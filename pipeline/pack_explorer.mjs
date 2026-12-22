// Run from anywhere with Node 20+. Uses only committed, ordered Atlas sources.
// Legacy patches depend on original row positions. Sort only after applying them.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gzipSync, gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = path.join(root, 'explorer.html');
const html = fs.readFileSync(page, 'utf8');
const manifest = html.match(/<template id="explorer-sources">([\s\S]*?)<\/template>/);
const model = html.match(/<script id="explorer-model">([\s\S]*?)<\/script>/);
const marker = /<!-- explorer build:start -->[\s\S]*?<!-- explorer build:end -->/;
assert(manifest && model && marker.test(html), 'Missing Explorer source list, model or build markers');
const context = vm.createContext({ URL });
const run = code => vm.runInContext(code, context);
for (const [, file] of manifest[1].matchAll(/src="(explorer_data\/[\w.-]+\.js)/g)) {
  run(fs.readFileSync(path.join(root, file), 'utf8'));
}
run(model[1]);
const { unpackCatalog, comparePapers, summarize, countByYear, citationStats, venueStats, wordStats } = context;
const { ALL, WB_VOCAB, WB_PAPERS, REFRESH_ABSTRACTS, VENUES, YMIN, YMAX,
  journalBatch20261222, ramDecember2026 } = run('({ALL, WB_VOCAB, WB_PAPERS, REFRESH_ABSTRACTS, ' +
    'VENUES, YMIN, YMAX, journalBatch20261222, ramDecember2026})');
// Each paper is counted once, under its primary venue, in the grouped UI.
const groupedVenues = run("venueGroups.flatMap(group => group.entries.map(([venue]) => venue))");
assert.deepEqual([...groupedVenues].sort(), [...VENUES].sort(),
  'Assign every Explorer venue to exactly one conference or journal group');
assert(ALL.length && ALL.every(r => VENUES.includes(r[0]) && r[1] >= YMIN && r[1] <= YMAX && r[4] >= 0),
  'Check venues, dates and counts before generating a full-catalog preview');
const sorted = ALL.slice().sort((a, b) => comparePapers(a, b, 'cites', true));
const wordsFor = r => WB_PAPERS[r[5] || r[8]];
const normalize = r => [...r.slice(0, 10), r[10] || '', r.citationSource || ''];
const overview = {
  total: sorted.length, first: sorted.slice(0, 500).map(normalize),
  summary: summarize(sorted), years: countByYear(sorted), venue: venueStats(sorted, 100),
  citations: citationStats(sorted), words: wordStats(sorted, WB_VOCAB, wordsFor),
  ram: [...ramDecember2026.keys()], journal: [...journalBatch20261222], abstracts: REFRESH_ABSTRACTS
};

const check = process.argv.includes('--check');
const output = 'explorer_data/fast/';
if (!check) fs.mkdirSync(path.join(root, output), { recursive: true });
function asset(name, bytes, ext = 'gz') {
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  const url = output + name + '-' + hash + '.' + ext;
  const file = path.join(root, url);
  if (check) {
    const existing = ext === 'js' ? Buffer.from(fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n'))
      : fs.readFileSync(file);
    assert(existing.equals(bytes), 'Stale ' + url);
  } else fs.writeFileSync(file, bytes);
  console.log(url, bytes.length);
  return url;
}
function packed(name, data) {
  const json = JSON.stringify(data);
  const bytes = gzipSync(json, { level: 9 });
  assert(gunzipSync(bytes).toString() === json, name + ' compression failed');
  return asset(name, bytes);
}

// Store author spellings once. Group related records to improve gzip ratios,
// then scatter them directly into citation rank order during decoding.
const names = [...new Set(ALL.flatMap(r => r[3].split('; ')))].sort();
const ids = new Map(names.map((s, i) => [s, i]));
const index = [packed('names', names)];
const ranks = new Map(sorted.map((r, i) => [r, i]));
const grouped = ALL.slice().sort((a, b) => a[0].localeCompare(b[0]) ||
  a[1] - b[1] || a[5].localeCompare(b[5]));
// Every comparator ends with year and title. Only those ties need a
// source position to retain stable ordering after changing sort columns.
const byTitle = ALL.slice().sort((a, b) => comparePapers(a, b, 'title', false));
const tied = new Set();
for (let i = 1; i < byTitle.length; i++) {
  if (!comparePapers(byTitle[i - 1], byTitle[i], 'title', false)) {
    tied.add(byTitle[i - 1]);
    tied.add(byTitle[i]);
  }
}
const original = new Map();
ALL.forEach((r, i) => { if (tied.has(r)) original.set(r, i); });
const parts = [names];
for (let i = 0; i < grouped.length; i += 30000) {
  const rows = grouped.slice(i, i + 30000);
  const chunk = {
    rank: rows.map(r => ranks.get(r)),
    ties: Object.fromEntries(rows.flatMap((r, j) => original.has(r) ? [[j, original.get(r)]] : [])),
    venue: rows.map(r => r[0]), year: rows.map(r => r[1]), title: rows.map(r => r[2]),
    authors: rows.map(r => r[3].split('; ').map(s => ids.get(s))),
    cites: rows.map(r => r[4]), doi: rows.map(r => r[5]),
    also: rows.map(r => r[6] === r[0] ? '' : r[6]), pages: rows.map(r => r[7]),
    url: rows.map(r => r[8]), missing: rows.map(r => r[9]),
    track: rows.map(r => r[10] || ''), source: rows.map(r => r.citationSource || '')
  };
  parts.push(chunk);
  index.push(packed('papers' + i / 30000, chunk));
}
const decoded = unpackCatalog(parts, sorted.length);
for (const [rank, row] of sorted.entries()) {
  assert.equal(JSON.stringify(normalize(decoded[rank])), JSON.stringify(normalize(row)), 'Rank ' + rank);
  assert.equal(decoded[rank].rank, rank);
  assert.equal(decoded[rank].order, original.get(row) || 0);
}
const words = packed('keywords', [WB_VOCAB, sorted.map(wordsFor)]);
const preview = asset('overview', Buffer.from('window.explorerOverview = ' + JSON.stringify(overview) + ';\n'), 'js');
const updated = html.replace(marker, [
  '<!-- explorer build:start -->',
  '<script defer fetchpriority="high" src="' + preview + '"></script>',
  '<script>const explorerFiles = ' + JSON.stringify({ index, words }) + ';</script>',
  '<!-- explorer build:end -->'
].join('\n'));
if (check) assert(updated.replaceAll('\r\n', '\n') === html.replaceAll('\r\n', '\n'), 'Rebuild the Explorer manifest');
else fs.writeFileSync(page, updated);
console.log('Verified', decoded.length, 'rows and', overview.words.covered, 'indexed abstracts.');
