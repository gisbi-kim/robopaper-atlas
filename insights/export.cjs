// Rebuild the standalone index after refreshing the Atlas. Run from repo root.
const fs = require("node:fs"),
  vm = require("node:vm"),
  z = require("node:zlib");
const box = vm.createContext({ URL });
for (const [, file] of fs
  .readFileSync("explorer.html", "utf8")
  .matchAll(/src="(explorer_data\/[a-z\d._-]+\.js)/gi)) {
  vm.runInContext(fs.readFileSync(file, "utf8"), box);
}
const rows = vm.runInContext(
  "ALL.map((r,i)=>[r[0],r[1],r[2],r[3],r[9]?null:r[4],r[5].toLowerCase(),r[6],r[8],r.citationSource||'',journalBatch20261222.has(r[5])?22:ramDecember2026.has(r[5])?15:0,r[10]||''])",
  box,
);
// Bundled supplements address rows by position. Refuse accidental reordering.
const previous = [0, 1].flatMap((n) =>
  JSON.parse(z.gunzipSync(fs.readFileSync("insights/data/papers" + n + ".gz"))),
);
const key = (r) => r[5] || [r[0], r[1], r[2]].join("|");
if (previous.some((r, i) => !rows[i] || key(rows[i]) !== key(r)))
  throw new Error("Rejoin extra.gz by DOI before reordering records");
const save = (key, obj) =>
  fs.writeFileSync(
    "insights/data/" + key + ".gz",
    z.gzipSync(JSON.stringify(obj), { level: 8 }),
  );
for (let k = 0; k < 2; k++)
  save(
    "papers" + k,
    rows.slice(
      Math.floor((k * rows.length) / 2),
      Math.floor(((k + 1) * rows.length) / 2),
    ),
  );
save(
  "baseline",
  Object.fromEntries(
    rows.filter((r) => r[5] && r[8]).map((r) => [r[5], [r[4], r[8]]]),
  ),
);
