"use strict";
const $ = (s) => document.querySelector(s),
  el = (id) => document.getElementById(id),
  num = (n) =>
    n == null ? "—" : n.toLocaleString("en-US", { maximumFractionDigits: 2 }),
  pct = (n, d) => (d ? num((100 * n) / d) + "%" : "—"),
  esc = (s) =>
    String(s ?? "").replace(
      /[<>&"']/g,
      (c) =>
        ({
          "<": "&lt;",
          ">": "&gt;",
          "&": "&amp;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    ),
  rich = (s) => (window.AtlasRichText ? window.AtlasRichText.format(s) : esc(s)),
  plain = (s) => (window.AtlasRichText ? window.AtlasRichText.plain(s) : String(s ?? "")),
  norm = (s) =>
    s
      .toLowerCase()
      .replace(/[-–—_/]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
const sum = (a) => a.reduce((x, y) => x + y, 0),
  avg = (a) => (a.length ? sum(a) / a.length : null),
  med = (a) => {
    let b = [...a].sort((x, y) => x - y),
      l = b.length;
    return l ? (b[l >> 1] + b[(l - 1) >> 1]) / 2 : null;
  };
const group = (a, fn) => {
    let m = new Map();
    for (let p of a) {
      let k = fn(p);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(p);
    }
    return m;
  },
  tally = (a) => {
    let m = new Map();
    for (let s of a) m.set(s, 1 + (m.get(s) || 0));
    return [...m].sort((a, b) => b[1] - a[1]);
  };
const years = Array.from({ length: 43 }, (_, i) => i + 1984),
  colors = ["#1261cb", "#e5670b", "#7552d4", "#14807b"],
  seriesColor = (i) => colors[i % colors.length],
  topics = {
    SLAM: "slam|simultaneous localization and mapping",
    Navigation: "navigation|navigating",
    Manipulation: "manipulation|grasping",
    VLA: "vision language action|vla",
    VLN: "vision and language navigation|vision language navigation|vln",
    "World models": "world model",
    Humanoids: "humanoid",
    Tactile: "tactile|touch sensing",
    Learning: "reinforcement learning|imitation learning",
    "Foundation models":
      "foundation model|large language model|vision language model",
    Memory: "memory|lifelong|long term",
    LiDAR: "lidar|laser scanner",
    Diffusion: "diffusion",
    Uncertainty: "uncertainty|uncertainties",
    "Multi-robot": "multi robot|multirobot|robot swarm",
    Drones: "aerial|drone|uav",
    Surgery: "surgery|surgical",
    Underwater: "underwater|subsea",
    "Motion planning": "motion planning|path planning",
  };
const views = {
  trends: "Trends",
  impact: "Citations",
  people: "Researchers",
  venues: "Venues",
  gaps: "Topic gaps",
  map: "World map",
  lineage: "Genealogy",
  monthly: "This month",
  history: "Snapshots",
};
let P,
  V,
  Y,
  A,
  D,
  X,
  W,
  prev,
  historyData = [],
  seq = 0,
  visible = [],
  shown = 0;
const src = async (name) => {
  let r = await fetch("data/" + name + ".gz");
  if (!r.ok) throw Error(name);
  let b = await r.arrayBuffer();
  return (
    new Uint8Array(b)[0] === 31
      ? new Response(
          new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip")),
        )
      : new Response(b)
  ).json();
};
function pattern(s) {
  const raw = topics[s] || s;
  const ts = raw.split("|").map(norm).filter(Boolean);
  return (p) =>
    !ts.length ||
    ts.some((t) =>
      t.length <= 4
        ? (" " + p.words + " ").includes(" " + t + " ")
        : p.txt.includes(t),
    );
}
const label = (a, v) => `<label>${a}${v}</label>`,
  input = (k, t, v = "", hint = "") =>
    `<label class="flex">${t}<input name="${k}" value="${esc(v)}" placeholder="${esc(hint)}" maxlength="240"></label>`,
  select = (k, t, a, v) =>
    label(
      t,
      `<select name="${k}">${a.map((x) => `<option value="${esc(x)}" ${String(x) === String(v) ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`,
    ),
  btn = (t, key, v, cls = "link") =>
    `<button type="button" class="${cls}" data-key="${key}" data-val="${esc(v)}">${esc(t)}</button>`,
  titleBtn = (t, key, v, cls = "link") =>
    `<button type="button" class="${cls}" data-key="${key}" data-val="${esc(v)}">${rich(t)}</button>`,
  box = (t, h) => `<section class="box"><h3>${t}</h3>${h}</section>`,
  stats = (xs) =>
    `<div class="stats">${xs.map(([k, v, accent]) => {
      const border = accent ? ` style="border-top: 3px solid ${accent}"` : "";
      return `<div class="stat"${border}><small>${k}</small><b>${v}</b></div>`;
    }).join("")}</div>`,
  table = (heads, rows) =>
    rows.length
      ? `<div class="scroll"><table><thead><tr>${heads.map((s) => `<th>${s}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c ?? "—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
      : "<p>No matching records in this selection.</p>";
const bar = (n, d) =>
    `<span class="bar"><i style="width:${d ? (n * 100) / d : 0}%"></i></span>`,
  url = (p) =>
    p.d
      ? "https://doi.org/" + encodeURI(p.d)
      : /^https:\/\//i.test(p.u)
        ? p.u
        : "../explorer.html?q=" + encodeURIComponent(p.t.split(",")[0]),
  link = (p) =>
    `<a href="${esc(url(p))}" target="_blank" rel="noopener">${rich(p.t)} ↗</a>`;
function plot(labels, series, unit = "Papers") {
  const w = innerWidth < 620 ? 430 : 800,
    x = (i) => 62 + (i * (w - 86)) / Math.max(1, labels.length - 1),
    max = Math.max(
      0.001,
      ...series.flatMap((s) => s[1]).filter(Number.isFinite),
    ),
    y = (n) => 207 - (165 * n) / max,
    tick = Math.ceil(labels.length / (w === 430 ? 5 : 10));
  return `<div class="note">${esc(unit)} · ${series.map(([k], i) => `<span class="key" style="background:${seriesColor(i)}"></span>${esc(k)}`).join("")}</div><svg class="plot" viewBox="0 0 ${w} 248" role="img" aria-label="${esc(unit)} by year">${[0, 0.25, 0.5, 0.75, 1].map((a) => `<path stroke="#dce4ec" d="M60 ${y(a * max)}H${w - 18}"/><text x="54" y="${y(a * max) + 4}" text-anchor="end">${num(a * max)}</text>`).join("")}${labels.map((l, i) => (i === labels.length - 1 || (i % tick === 0 && labels.length - 1 - i >= tick * 0.62) ? `<text x="${x(i)}" y="231" text-anchor="middle">${l}</text>` : "")).join("")}${series.map(([k, v], j) => `<path stroke="${seriesColor(j)}" stroke-width="2.6" fill="none" d="${v.map((n, i) => (n == null ? "" : (v[i - 1] == null ? "M" : "L") + x(i) + " " + y(n))).join(" ")}"/>${v.map((n, i) => (n == null ? "" : `<circle cx="${x(i)}" cy="${y(n)}" r="3.5" fill="${seriesColor(j)}"><title>${labels[i]} · ${esc(k)} · ${num(n)}</title></circle>`)).join("")}`).join("")}</svg>`;
}
function rank() {
  for (const [, a] of group(
    P.filter((p) => p.c != null),
    (p) => p.v + "|" + p.y,
  )) {
    a.sort((x, y) => y.c - x.c);
    let i = 0;
    while (i < a.length) {
      let j = i + 1;
      while (j < a.length && a[j].c === a[i].c) j++;
      for (let k = i; k < j; k++)
        Object.assign(a[k], {
          rank: i + 1,
          total: a.length,
          percent: 100 * (1 - (i + j) / 2 / a.length),
          ties: j - i,
        });
      i = j;
    }
  }
}
const author = (p) =>
    p.a
      .split(";")
      .map((x) => x.trim())
      .filter(Boolean),
  impact = (a, b) => (b.c ?? -1) - (a.c ?? -1),
  recent = (a, b) => b.y - a.y || impact(a, b);
function paperTable(a) {
  return table(
    [
      "Paper · open details",
      "Venue",
      "Year",
      "Cites",
      "Rank / N",
      "Percentile",
    ],
    a.map((p) => [
      titleBtn(p.t, "paper", p.i) +
        `<small>${esc(p.a.slice(0, 115))}${p.a.length > 115 ? "…" : ""}</small>`,
      esc(p.v),
      p.y,
      `<span title="${esc(p.source)}">${num(p.c)}</span>`,
      p.rank ? `${p.ties > 1 ? "T" : ""}${num(p.rank)} / ${num(p.total)}` : "—",
      num(p.percent),
    ]),
  );
}
function papers(a, title = "Papers") {
  visible = a;
  shown = 30;
  return box(
    `${title} · ${num(a.length)}`,
    `<div id="pt">${paperTable(a.slice(0, shown))}</div><div class="row"><button id="more" class="light" ${a.length <= shown ? "hidden" : ""}>Show 50 more</button>${a.length ? btn("Export all results ↓", "csv", "", "light") : ""}</div>`,
  );
}
function csv() {
  let rows = [
    [
      "Title",
      "Authors",
      "Venue",
      "Year",
      "DOI",
      "Citations",
      "Source",
      "Rank",
      "Cohort",
      "Percentile",
    ],
    ...visible.map((p) => [
      p.t,
      p.a,
      p.v,
      p.y,
      p.d,
      p.c,
      p.source,
      p.rank,
      p.total,
      p.percent,
    ]),
  ];
  let text = rows
    .map((r) =>
      r
        .map(
          (v) =>
            '"' +
            String(v ?? "")
              .replace(/^[=+@-]/, "'$&")
              .replaceAll('"', '""') +
            '"',
        )
        .join(","),
    )
    .join("\r\n");
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff", text], { type: "text/csv" }),
  );
  a.download = "atlas-" + state().tab + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function state() {
  let q = Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
  for (let k of ["from", "to"])
    if (q[k] && !years.includes(Number(q[k]))) delete q[k];
  return { ...q, tab: Object.hasOwn(views, q.tab) ? q.tab : "trends" };
}
function go(q) {
  let h = "#" + new URLSearchParams(q);
  if (location.hash === h) render();
  else location.hash = h;
}
const range = (q) =>
    select("from", "From", years, q.from || 1984) +
    select("to", "Through", [...years].reverse(), q.to || 2026),
  venue = (q) => select("v", "Venue", ["All", ...V], q.v),
  topic = (k, t, v) =>
    `<label class="flex">${t}<input maxlength="160" name="${k}" list="topics" value="${esc(v)}"></label>`,
  options = () =>
    `<datalist id="topics">${Object.keys(topics)
      .map((t) => `<option>${esc(t)}</option>`)
      .join("")}</datalist>`;
function page(h, desc, fields, body, submit = "Apply") {
  el("panel").innerHTML =
    `<h2>${h}</h2><p>${desc}</p>${fields ? `<form class="controls" id="filters">${fields}<button>${submit}</button></form>${options()}` : ""}${body}`;
}
const inScope = (p, q) =>
  (!q.v || q.v === "All" || p.v === q.v) &&
  p.y >= +(q.from || 1984) &&
  p.y <= +(q.to || 2026);
function trends(q) {
  let terms = [
      q.a ?? "SLAM",
      q.b ?? "Manipulation",
      q.c ?? "Foundation models",
    ].filter(Boolean),
    ys = years.filter((y) => y >= +(q.from || 1984) && y <= +(q.to || 2026)),
    base = P.filter((p) => inScope(p, q)),
    g = group(base, (p) => p.y);
  let sets = terms.map((t) => base.filter(pattern(t))),
    counts = sets.map((a) => {
      let m = group(a, (p) => p.y);
      return ys.map((y) => m.get(y)?.length || 0);
    }),
    shares = counts.map((a) =>
      a.map((n, i) => (g.get(ys[i]) ? (100 * n) / g.get(ys[i]).length : null)),
    );
  let curr = base.filter((p) => p.y > ys.at(-1) - 3),
    last = base.filter((p) => p.y > ys.at(-1) - 6 && p.y <= ys.at(-1) - 3);
  let growth = Object.keys(topics)
    .map((t) => {
      let f = pattern(t),
        n = curr.filter(f).length,
        b = last.filter(f).length;
      return [t, b, n, 100 * (n / curr.length - b / last.length)];
    })
    .sort((a, b) => b[3] - a[3]);
  const life = terms.map((t, j) => {
    let z = counts[j],
      k = z.findIndex(Boolean),
      peak = z.indexOf(Math.max(...z)),
      eligible = shares[j].map((v, i) =>
        (g.get(ys[i])?.length || 0) >= 30 ? v : -1,
      ),
      best = eligible.indexOf(Math.max(...eligible));
    return [
      esc(t),
      ys[k] || "—",
      k >= 0 ? ys[peak] + " · " + num(z[peak]) : "—",
      k >= 0 && eligible[best] > 0
        ? ys[best] + " · " + num(eligible[best]) + "%"
        : "—",
    ];
  });
  let rows = ys
    .map((y, i) => [
      y,
      num(g.get(y)?.length || 0),
      ...counts.map((a, j) => num(a[i]) + " · " + pct(a[i], g.get(y)?.length)),
    ])
    .reverse();
  page(
    "Research trends",
    "Compare title matches by year. Pick a topic or type a phrase. Separate synonyms with |. A paper may match several topics.",
    topic("a", "Topic A", q.a ?? "SLAM") +
      topic("b", "Topic B", q.b ?? "Manipulation") +
      topic("c", "Topic C", q.c ?? "Foundation models") +
      venue(q) +
      range(q),
    stats([
      ["In scope", num(base.length), "var(--line)"],
      ...sets.map((a, i) => [esc(terms[i]), num(a.length), seriesColor(i)]),
    ]) +
      box(
        "Share of papers",
        plot(
          ys,
          terms.map((t, i) => [t, shares[i]]),
          "Share (%)",
        ),
      ) +
      box(
        "Publication volume",
        plot(
          ys,
          terms.map((t, i) => [t, counts[i]]),
        ),
      ) +
      (ys.length >= 6 && last.length && curr.length
        ? box(
            `Topic shifts · ${ys.at(-1) - 5}–${ys.at(-1) - 3} vs ${ys.at(-1) - 2}–${ys.at(-1)}`,
            table(
              ["Topic", "Earlier papers", "Recent papers", "Change (pp)"],
              growth.map(([t, b, n, x]) => [
                btn(t, "trend", t),
                num(b),
                num(n),
                (x > 0 ? "+" : "") + num(x),
              ]),
            ),
          )
        : "") +
      box(
        "First appearances and peaks",
        table(
          ["Topic", "First match", "Peak count", "Peak share · N ≥ 30"],
          life,
        ),
      ) +
      box(
        "Annual counts and shares",
        table(["Year", "All", ...terms.map(esc)], rows),
      ) +
      papers([...new Set(sets.flat())].sort(impact), "Selected topics"),
  );
}
function citations(q) {
  const f = pattern(q.q ?? ""),
    mode = q.sort || "Citations",
    a = P.filter(
      (p) =>
        inScope(p, q) &&
        f(p) &&
        (!q.author || p.a.toLowerCase().includes(q.author.toLowerCase())),
    );
  const c = a.filter((p) => p.c != null),
    s = sum(c.map((p) => p.c)),
    top = c.sort(impact).slice(0, Math.ceil(c.length * 0.01));
  const annual = (p) =>
    Object.entries(X.works[p.i]?.[2] || {}).filter(
      ([y]) => +y >= p.y && +y <= 2026,
    );
  const filter = {
    "Early impact": (p) => p.y >= 2024 && p.percent >= 90,
    Evergreen: (p) =>
      p.y <= 2016 &&
      annual(p).filter(([y, n]) => y >= 2017 && n > 0).length === 10,
    "Delayed recognition": (p) =>
      p.y >= 2016 &&
      p.y <= 2021 &&
      sum(
        annual(p)
          .filter(([y]) => y < p.y + 3)
          .map((x) => x[1]),
      ) <= 5 &&
      sum(
        annual(p)
          .filter(([y]) => y >= p.y + 3)
          .map((x) => x[1]),
      ) >= 30,
  };
  const out = a
    .filter(filter[mode] || (() => true))
    .sort(
      mode === "Percentile" || mode === "Early impact"
        ? (a, b) => (b.percent ?? -1) - (a.percent ?? -1) || impact(a, b)
        : impact,
    );
  page(
    "Citation intelligence",
    "Ranks use all measured papers in the same venue and year. Ties share a rank and percentile uses the midpoint of each tie. Open a paper to inspect its source.",
    input("q", "Title", q.q || "") +
      input("author", "Author contains", q.author || "") +
      venue(q) +
      range(q) +
      select(
        "sort",
        "View",
        [
          "Citations",
          "Percentile",
          "Early impact",
          "Evergreen",
          "Delayed recognition",
        ],
        mode,
      ),
    stats([
      ["Measured / matches", num(c.length) + " / " + num(a.length)],
      ["Median citations", num(med(c.map((p) => p.c)))],
      ["Top 1% share", pct(sum(top.map((p) => p.c)), s)],
      ["Top decile in cohort", num(c.filter((p) => p.percent >= 90).length)],
    ]) +
      `<p class="note">Summary covers all matches. Early impact uses the top decile since 2024. Evergreen and delayed recognition use only the ${num(Object.keys(X.works).length)} sampled OpenAlex histories. <a href="method.html">Definitions</a> · <a href="#tab=history">Citation velocity →</a></p>` +
      papers(out, mode),
  );
}
function names(a) {
  return tally(a.flatMap((p) => author(p)));
}
function tags(a) {
  return Object.keys(topics)
    .map((t) => [t, a.filter(pattern(t)).length])
    .filter((x) => x[1])
    .sort((a, b) => b[1] - a[1]);
}
function profile(q) {
  let name = q.name ?? "Giseop Kim",
    s = name.trim().toLowerCase();
  if (!A) {
    A = new Map();
    for (let p of P)
      for (let n of new Set(author(p))) {
        if (!A.has(n)) A.set(n, []);
        A.get(n).push(p);
      }
  }
  let key = A.has(name)
      ? name
      : [...A.keys()].find((n) => n.toLowerCase() === s),
    a = key ? A.get(key) : [],
    matches = [...A.keys()]
      .filter((n) => n.toLowerCase().includes(s))
      .sort((a, b) => A.get(b).length - A.get(a).length);
  let head =
    "Names are matched as printed. Different people can share a name, and spelling variants may split one profile.";
  if (!a.length)
    return page(
      "Find a researcher",
      head,
      input("name", "Author name", name),
      table(
        ["Matching names", "Papers"],
        matches
          .slice(0, 80)
          .map((k) => [btn(k, "name", k), num(A.get(k).length)]),
      ),
      "Search",
    );
  let options = names(a)
    .filter(([n]) => n !== key)
    .map(([n]) => n);
  const ids = [...new Set(a.flatMap((p) => X.identity?.[p.i]?.[key] || []))];
  if (ids.includes(q.person))
    a = a.filter((p) => X.identity[p.i]?.[key]?.includes(q.person));
  if (q.with && q.with !== "All")
    a = a.filter((p) => author(p).includes(q.with));
  let c = a.filter((p) => p.c != null),
    co = names(a).filter(([n]) => n !== key),
    seen = new Set([key, ...options]),
    by = group(a, (p) => p.y),
    ys = years.filter((y) => y >= Math.min(...by.keys())),
    ts = tags(a).slice(0, 5),
    candidates = new Map();
  const words = (p) => [
    ...new Set(p.words.split(" ").filter((w) => w.length > 3 && !stop.has(w))),
  ];
  const terms = tally(a.flatMap(words))
      .slice(0, 14)
      .map((x) => x[0]),
    search = new Set(terms);
  for (const p of P) {
    let n = words(p).filter((w) => search.has(w)).length;
    if (n < 2) continue;
    for (let k of author(p))
      if (!seen.has(k)) {
        let rec = candidates.get(k) || [0, 0];
        rec[0] += n;
        rec[1]++;
        candidates.set(k, rec);
      }
  }
  const similar = [...candidates]
    .map(([n, [z, k]]) => [n, k, z / Math.sqrt(A.get(n).length + 4)])
    .sort((a, b) => b[2] - a[2])
    .slice(0, 12);
  page(
    esc(key),
    head,
    input("name", "Search name or fragment", name) +
      select("with", "Disambiguate by co-author", ["All", ...options], q.with) +
      (ids.length
        ? select(
            "person",
            "Reported ID · partial coverage",
            ["All", ...ids],
            q.person,
          )
        : ""),
    stats([
      ["Papers", num(a.length)],
      [
        "First listed",
        pct(a.filter((p) => author(p)[0] === key).length, a.length),
      ],
      [
        "Citations · " + num(c.length) + " measured",
        c.length ? num(sum(c.map((p) => p.c))) : "—",
      ],
      ["Co-authors", num(co.length)],
    ]) +
      box(
        "Publication history",
        plot(ys, [
          ["All", ys.map((y) => by.get(y)?.length || 0)],
          [
            "First listed",
            ys.map(
              (y) => by.get(y)?.filter((p) => author(p)[0] === key).length || 0,
            ),
          ],
        ]) +
          plot(
            ys,
            [
              [
                "Current citations by publication year",
                ys.map((y) => {
                  let r = by.get(y)?.filter((p) => p.c != null);
                  return r?.length ? sum(r.map((p) => p.c)) : null;
                }),
              ],
            ],
            "Citations",
          ),
      ) +
      (ts.length
        ? box(
            "Topics over time",
            plot(
              ys,
              ts
                .slice(0, 4)
                .map(([t]) => [
                  t,
                  ys.map((y) => by.get(y)?.filter(pattern(t)).length || 0),
                ]),
            ),
          )
        : "") +
      `<div class="grid">${box(
        "Collaborators",
        table(
          ["Name", "Papers", "First–last"],
          co.slice(0, 40).map(([n, k]) => {
            let yrs = a.filter((p) => author(p).includes(n)).map((p) => p.y);
            return [
              btn(n, "name", n),
              k,
              Math.min(...yrs) + "–" + Math.max(...yrs),
            ];
          }),
        ),
      )}${box(
        "Potential collaborators",
        '<p class="note">Shared title terms, with no joint paper in this collection. Score discounts prolific authors.</p>' +
          table(
            ["Name", "Matches", "Score"],
            similar.map(([n, k, z]) => [btn(n, "name", n), k, num(z)]),
          ),
      )}</div>` +
      box(
        "Venue profile",
        table(
          ["Venue", "Papers", "Median percentile"],
          [...group(a, (p) => p.v)].map(([v, r]) => [
            esc(v),
            r.length,
            num(med(r.filter((p) => p.rank).map((p) => p.percent))),
          ]),
        ),
      ) +
      papers([...a].sort(impact)),
    "Search",
  );
}
const stop = new Set(
  "with from this that using based through towards toward robot robots robotic robotics approach novel method system systems real time learning and for the into via under over paper model models data study their these have more which used show your proposes proposed present".split(
    " ",
  ),
);
function venues(q) {
  let v1 = V.includes(q.a) ? q.a : "ICRA",
    v2 = V.includes(q.b) ? q.b : "IROS",
    f = pattern(q.q || ""),
    a = P.filter((p) => inScope(p, q) && f(p)),
    g = group(a, (p) => p.v),
    ys = years.filter((y) => y >= +(q.from || 1984) && y <= +(q.to || 2026));
  let firsts = new Map();
  for (let p of a)
    if (p.v === v1 || p.v === v2)
      for (let k of author(p)) {
        let id = p.v + "\t" + k;
        firsts.set(id, Math.min(firsts.get(id) || Infinity, p.y));
      }
  let sets = [v1, v2].map((v) => new Set((g.get(v) || []).flatMap(author))),
    common = [...sets[0]].filter((k) => sets[1].has(k));
  let terms = new Set(
      norm(q.text || "")
        .replace(/[^\p{L}\p{N} ]/gu, " ")
        .split(" ")
        .filter((t) => t.length >= 3 && !stop.has(t)),
    ),
    scores = [];
  if (terms.size)
    for (const p of a) {
      let words = new Set(p.words.split(" ")),
        hits = [...words].filter((t) => terms.has(t));
      if (hits.length >= Math.min(2, terms.size))
        scores.push([p, hits.length / Math.sqrt(words.size * terms.size)]);
    }
  let nearest = scores
    .sort((a, b) => b[1] - a[1])
    .slice(0, 50)
    .map((x) => x[0]);
  const series = [v1, v2].map((v) => {
    let k = group(g.get(v) || [], (p) => p.y);
    return [v, ys.map((y) => k.get(y)?.length || 0)];
  });
  page(
    "Venue intelligence",
    "Compare publication volume, citation distributions and overlap. Enter a draft title or abstract for a local title-similarity search.",
    select("a", "Venue A", V, v1) +
      select("b", "Venue B", V, v2) +
      range(q) +
      input("q", "Limit to topic", q.q || "") +
      `<label style="flex-basis:100%">Where should I submit?<textarea rows="2" name="text" maxlength="3000" placeholder="Paste a draft title or abstract">${esc(q.text || "")}</textarea></label>`,
    (q.text
      ? box(
          "Venues of the closest matches",
          '<p class="note">Up to 50 title matches by cosine similarity of distinct words. Venue frequency reflects corpus size. Acceptance chances are unknown.</p>' +
            table(
              ["Venue", "Matches", "Share"],
              tally(nearest.map((p) => p.v)).map(([v, n]) => [
                esc(v),
                n,
                pct(n, nearest.length),
              ]),
            ),
        ) + papers(nearest, "Similar titles")
      : "") +
      stats([
        [esc(v1) + " authors", num(sets[0].size)],
        [esc(v2) + " authors", num(sets[1].size)],
        ["Shared names", num(common.length)],
        [
          "Jaccard overlap",
          pct(common.length, sets[0].size + sets[1].size - common.length),
        ],
      ]) +
      box("Annual volume", plot(ys, series)) +
      box(
        "Venue growth and concentration",
        table(
          [
            "Venue",
            "First 3 years",
            "Last 3 years",
            "Change",
            "Top 1% citation share",
          ],
          series.map(([v, s]) => {
            let a = s.slice(0, 3),
              b = s.slice(-3),
              c = (g.get(v) || [])
                .map((p) => p.c)
                .filter((n) => n != null)
                .sort((a, b) => b - a);
            return [
              esc(v),
              ys.length >= 6 ? num(sum(a)) : "—",
              ys.length >= 6 ? num(sum(b)) : "—",
              ys.length >= 6 ? pct(sum(b) - sum(a), sum(a)) : "—",
              pct(sum(c.slice(0, Math.ceil(c.length * 0.01))), sum(c)),
            ];
          }),
        ),
      ) +
      box(
        "All venues",
        table(
          [
            "Venue",
            "Papers",
            "Measured",
            "Mean cites",
            "Median",
            "P90",
            "Authors / paper",
            "Top topic",
          ],
          [...g]
            .sort((a, b) => b[1].length - a[1].length)
            .map(([v, r]) => {
              let c = r
                .filter((p) => p.c != null)
                .map((p) => p.c)
                .sort((a, b) => a - b);
              return [
                btn(v, "venue", v),
                num(r.length),
                num(c.length),
                num(avg(c)),
                num(med(c)),
                num(c[Math.ceil(0.9 * c.length) - 1]),
                num(avg(r.map((p) => author(p).length))),
                esc(tags(r)[0]?.[0] || "—"),
              ];
            }),
        ),
      ) +
      box(
        "Shared authors · first appearances",
        "<p>Among shared names, " +
          num(
            common.filter(
              (n) => firsts.get(v1 + "\t" + n) < firsts.get(v2 + "\t" + n),
            ).length,
          ) +
          " appeared in " +
          esc(v1) +
          " first and " +
          num(
            common.filter(
              (n) => firsts.get(v1 + "\t" + n) > firsts.get(v2 + "\t" + n),
            ).length,
          ) +
          " in " +
          esc(v2) +
          " first within this selection. Others first appeared in the same year.</p>" +
          table(
            ["Name", esc(v1), esc(v2)],
            common
              .map((k) => [k, ...[v1, v2].map((v) => firsts.get(v + "\t" + k))])
              .sort((a, b) => b[2] - a[2])
              .slice(0, 40)
              .map(([k, y, z]) => [btn(k, "name", k), y, z]),
          ),
      ),
    "Compare",
  );
}
function gaps(q) {
  let a = q.a ?? "SLAM",
    b = q.b ?? "Memory",
    f = pattern(a),
    g = pattern(b),
    base = P.filter((p) => inScope(p, q)),
    x = base.filter(f),
    y = base.filter(g),
    both = x.filter(g),
    ys = years.filter((y) => y >= +(q.from || 1984) && y <= +(q.to || 2026)),
    expected = (x.length * y.length) / base.length;
  page(
    "Topic gaps",
    "Inspect the intersection of two title queries. The expected count assumes independent topic matches. Sparse results can reflect terminology and coverage.",
    topic("a", "Topic A", a) + topic("b", "Topic B", b) + range(q) + venue(q),
    stats([
      ["Topic A", num(x.length)],
      ["Topic B", num(y.length)],
      ["Both", num(both.length)],
      ["Expected", Number.isFinite(expected) ? num(expected) : "—"],
    ]) +
      box(
        "Joint appearances",
        plot(ys, [
          ["Intersection", ys.map((y) => both.filter((p) => p.y === y).length)],
        ]) +
          `<p>Observed / expected · ${expected ? num(both.length / expected) + "×" : "—"} &nbsp; · &nbsp; Median citations · ${num(med(both.filter((p) => p.c != null).map((p) => p.c)))}</p>`,
      ) +
      `<div class="grid">${box(
        "Other intersections with A",
        table(
          ["Topic", "Together", "Last 3 years"],
          Object.keys(topics)
            .filter((t) => t !== a)
            .map((t) => [t, x.filter(pattern(t))])
            .sort((a, b) => b[1].length - a[1].length)
            .map(([t, r]) => [
              btn(t, "gap", t),
              r.length,
              r.filter((p) => p.y > +(q.to || 2026) - 3).length,
            ]),
        ),
      )}${box(
        "Authors at the intersection",
        table(
          ["Name", "Papers"],
          names(both)
            .slice(0, 25)
            .map(([n, k]) => [btn(n, "name", n), k]),
        ),
      )}</div>` +
      papers(both.sort(recent), "Joint papers"),
  );
}
const regions = new Intl.DisplayNames(["en"], { type: "region" }),
  country = (k) => (/^[A-Z]{2}$/.test(k) ? regions.of(k) || k : "Unassigned");
function mapView(q) {
  let f = pattern(q.q || ""),
    base = P.filter((p) => inScope(p, q) && f(p)),
    a = base.filter((p) => X.geo[p.i]),
    places = new Map(),
    orgs = new Map(),
    pairs = new Map();
  function add(m, k, p) {
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(p);
  }
  for (let p of a) {
    let cs = [...new Set(X.geo[p.i].map((x) => x[0]))].sort();
    for (let c of cs) add(places, c, p);
    for (let i = 0; i < cs.length; i++)
      for (let j = i + 1; j < cs.length; j++)
        add(pairs, [country(cs[i]), country(cs[j])].join(" × "), p);
    for (let org of new Set(
      X.geo[p.i]
        .filter(([c, n]) => n && (!q.country || c === q.country))
        .map((x) => x[1]),
    ))
      add(orgs, org, p);
  }
  let max = Math.max(1, ...[...places.values()].map((r) => r.length)),
    ys = years.filter((y) => y >= +(q.from || 1984) && y <= +(q.to || 2026)),
    chosen = q.country ? places.get(q.country) || [] : a,
    selection = q.org ? orgs.get(q.org) || [] : chosen;
  const sorted = (m) => [...m].sort((a, b) => b[1].length - a[1].length);
  let svg = `<svg class="plot" viewBox="0 0 720 331" aria-label="Papers with reported affiliations by country">${Object.entries(
    W,
  )
    .map(([k, path]) => {
      let n = places.get(k)?.length || 0;
      return `<path d="${path}" stroke="#fff" stroke-width=".55" fill="${q.country === k ? "#e98137" : n ? "hsl(215 76% " + (93 - (68 * Math.log1p(n)) / Math.log1p(max)) + "%)" : "#e2e8ef"}" ${n ? `data-country="${k}"` : ""}><title>${esc(country(k))} · ${num(n)}</title></path>`;
    })
    .join("")}</svg>`;
  const corp =
    /corporation|industries|inc\.?$|ltd\.?$|bosch|google|nvidia|microsoft|amazon|apple|huawei|toyota|samsung|technologies|research gmbh/i;
  const institution = (a) =>
    table(
      ["Affiliation · select for papers", "Papers", "Citations"],
      a.map(([n, r]) => [
        btn(n, "org", n),
        num(r.length),
        r.some((p) => p.c != null) ? num(sum(r.map((p) => p.c || 0))) : "—",
      ]),
    );
  page(
    "World map",
    "Reported affiliations at publication. Coverage varies by venue and year. Each paper counts once per country or institution. Names are approximate and may have variants.",
    range(q) +
      venue(q) +
      input("q", "Topic", q.q || "") +
      `<label>Country<select name="country"><option value="">All countries</option>${[
        ...places.keys(),
      ]
        .sort((a, b) => country(a).localeCompare(country(b)))
        .map(
          (c) =>
            `<option value="${c}" ${q.country === c ? "selected" : ""}>${esc(country(c))}</option>`,
        )
        .join("")}</select></label>`,
    stats([
      ["Affiliated papers", num(a.length)],
      ["Coverage", pct(a.length, base.length)],
      ["Countries / regions", num(places.size)],
      ["Selected papers", num(selection.length)],
    ]) +
      box(
        q.country
          ? esc(country(q.country)) +
              " · " +
              btn("Clear country", "country", "")
          : "Global distribution",
        svg +
          '<p class="note">Grey · no mapped data &nbsp; Light to dark · 1 to ' +
          num(max) +
          " papers (log scale) &nbsp; Orange · selected. Boundaries from Natural Earth.</p>" +
          label(
            "Through " + (q.to || 2026),
            `<input id="time" type="range" min="${+(q.from || 1984)}" max="2026" value="${+(q.to || 2026)}">`,
          ),
      ) +
      box(
        "Measured share by publication year",
        plot(
          ys,
          (q.country ? [[q.country, chosen]] : sorted(places).slice(0, 4)).map(
            ([k, r]) => {
              let m = group(r, (p) => p.y),
                all = group(a, (p) => p.y);
              return [
                country(k),
                ys.map((y) =>
                  all.get(y)?.length
                    ? (100 * (m.get(y)?.length || 0)) / all.get(y).length
                    : null,
                ),
              ];
            },
          ),
          "% of affiliated papers",
        ),
      ) +
      `<div class="grid">${box(
        "Country coverage",
        table(
          ["Country", "Papers", "Share", "Mean cites"],
          sorted(places).map(([c, r]) => [
            btn(country(c), "country", c) + bar(r.length, max),
            num(r.length),
            pct(r.length, a.length),
            num(avg(r.filter((p) => p.c != null).map((p) => p.c))),
          ]),
        ),
      )}${box(
        "International collaboration",
        table(
          ["Country pair", "Joint papers"],
          sorted(pairs)
            .filter(
              ([n]) =>
                !q.country || n.split(" × ").includes(country(q.country)),
            )
            .slice(0, 80)
            .map(([n, r]) => [esc(n), num(r.length)]),
        ),
      )}</div>` +
      `<div class="grid">${box("Institutions", institution(sorted(orgs).slice(0, 100)))}${box(
        "Industry · name-based estimate",
        institution(
          sorted(orgs)
            .filter(([n]) => corp.test(n))
            .slice(0, 80),
        ),
      )}</div>` +
      papers([...selection].sort(impact), esc(q.org || "Mapped papers")),
  );
}
function historyView(q) {
  let source = q.source || "All",
    topic = pattern(q.q || ""),
    points = historyData.length
      ? historyData
      : [{ date: "2026-12-22", data: null }],
    selected = points.find((x) => x.date === q.date) || points.at(-1),
    end = selected.date,
    start = points[points.indexOf(selected) - 1]?.date || "2026-10-17",
    earlier = points[points.indexOf(selected) - 1]?.data || prev,
    days = Math.round((Date.parse(end) - Date.parse(start)) / 86400000),
    a = [];
  for (let p of P) {
    if (!inScope(p, q) || !topic(p)) continue;
    let k = p.d || p.t,
      last = earlier[k],
      next = selected.data ? selected.data[k] : [p.c, p.source];
    if (
      !last ||
      !next ||
      last[1] !== next[1] ||
      last[0] == null ||
      next[0] == null ||
      (source !== "All" && next[1] !== source)
    )
      continue;
    a.push([p, last[0], next[0], next[0] - last[0], next[1]]);
  }
  a.sort((a, b) => b[3] - a[3] || b[2] - a[2]);
  page(
    "Citation snapshots",
    "Only matching papers measured by the same index at both dates are compared. Changes can include indexing corrections. Rates are normalized to 30 days.",
    select(
      "date",
      "Ending snapshot",
      points.map((x) => x.date),
      end,
    ) +
      select(
        "source",
        "Index",
        ["All", "OpenAlex", "Semantic Scholar", "Crossref"],
        source,
      ) +
      venue(q) +
      input("q", "Topic", q.q || ""),
    stats([
      ["Interval", days + " days"],
      ["Comparable papers", num(a.length)],
      ["Increased", num(a.filter((x) => x[3] > 0).length)],
      ["Median change", num(med(a.map((x) => x[3])))],
    ]) +
      box(
        "Rising papers · " + start + " → " + end,
        table(
          ["Paper", "Index", "Before", "After", "Δ", "Δ / 30d"],
          a
            .slice(0, 150)
            .map(([p, b, n, d, s]) => [
              titleBtn(p.t, "paper", p.i) + `<small>${esc(p.v)} · ${p.y}</small>`,
              s,
              b,
              n,
              num(d),
              num((d * 30) / days),
            ]),
        ),
      ) +
      box(
        "Archive",
        '<p><a href="https://github.com/gisbi-kim/robopaper-atlas/tree/atlas-observations" target="_blank" rel="noopener">All archived files ↗</a> · The viewer loads the two latest automated months. October covers RSS, T-RO, IJRR and CoRL only. December is the full Atlas baseline. Subsequent monthly snapshots track OpenAlex DOI matches. Missing observations remain absent.</p><div class="row"><a href="data/october.gz">October 2026 ↓</a><a href="data/baseline.gz">December DOI baseline ↓</a>' +
          points
            .slice(1)
            .flatMap((x) =>
              x.files.map((f) => `<a href="${remote + f}">${f} ↓</a>`),
            )
            .join("") +
          "</div>",
      ),
  );
}
const openalex = "https://api.openalex.org/works/";
async function jsonRequest(url) {
  let r = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw Error("HTTP " + r.status);
  return r.json();
}
function annual(w) {
  let cy = w?.[2];
  if (!cy || !Object.keys(cy).length) return "";
  let ys = years.filter((y) => y >= Math.min(...Object.keys(cy)));
  return box(
    "Citations received by year · OpenAlex",
    plot(ys, [["Citations", ys.map((y) => cy[y] || 0)]], "Citations"),
  );
}
const lineCard = (p) =>
  `<article>${titleBtn(p.t, "line", p.i)}<small>${p.y} · ${esc(p.v)} · ${num(p.c)} cites</small></article>`;
function genealogy(q) {
  let t = q.q ?? "Scan Context",
    s = norm(t),
    a = P.filter((p) => p.d === t.toLowerCase() || p.txt.includes(s)).sort(
      impact,
    ),
    p = P.find((p) => p.d && p.d === q.doi) || P[Number(q.id)] || a[0];
  let fields = input("q", "Paper title or DOI", t);
  if (!p)
    return page(
      "Paper genealogy",
      "Search for a paper in the Atlas.",
      fields,
      "<p>No matching papers.</p>",
      "Search",
    );
  let w = X.works[p.i],
    out = (w?.[1] || [])
      .map((i) => P[i])
      .filter(Boolean)
      .sort(impact),
    inc = Object.keys(X.works)
      .filter((i) => X.works[i][1].includes(p.i))
      .map((i) => P[i])
      .sort(recent);
  page(
    "Paper genealogy",
    "Follow documented references in either direction. Citation links alone cannot establish technical inheritance or criticism.",
    fields,
    box(
      link(p),
      `<p>${esc(p.a)} · ${esc(p.v)} ${p.y}</p><div class="row">${btn("Paper details", "paper", p.i, "light")}${p.d ? btn("Load live references & citing works", "live", p.i, "light") + btn("Citation intents", "intent", p.i, "light") : ""}</div><div id="status">${w ? "OpenAlex sample · " + out.length + " of " + w[3] + " references linked inside Atlas." : "No stored outgoing references for this paper."}</div>`,
    ) +
      `<section id="tree"><div class="flow"><div><h3>References → this paper · ${out.length}</h3>${out.map(lineCard).join("") || "No indexed links in the sample."}</div><div><h3>This paper → citing works · ${inc.length}</h3>${inc.map(lineCard).join("") || "No indexed links in the sample."}</div></div>${annual(w)}</section>` +
      papers(a, "Search matches · select a paper to explore"),
    "Search",
  );
}
async function live(p) {
  const ticket = seq,
    status = el("status");
  status.textContent = "Looking up OpenAlex…";
  try {
    const w = await jsonRequest(openalex + "https://doi.org/" + encodeURI(p.d)),
      id = w.id.split("/").pop();
    if (ticket !== seq) return;
    const get = (filter) =>
      jsonRequest(
        openalex +
          "?per_page=100&select=id,doi,title,publication_year,cited_by_count&filter=" +
          encodeURIComponent(filter),
      );
    const results = await Promise.allSettled([
      w.referenced_works.length
        ? get(
            "openalex_id:" +
              w.referenced_works
                .slice(0, 100)
                .map((s) => s.split("/").pop())
                .join("|"),
          )
        : { results: [] },
      get("cites:" + id),
    ]);
    if (ticket !== seq) return;
    const card = (x) => {
      let hit = D.get((x.doi || "").toLowerCase().split("doi.org/").pop());
      return hit
        ? lineCard(hit)
        : `<article><a target="_blank" rel="noopener" href="https://openalex.org/${encodeURIComponent(x.id.split("/").pop())}">${rich(x.title)} ↗</a><small>${x.publication_year} · ${num(x.cited_by_count)} citations</small></article>`;
    };
    const column = (r, i) =>
      `<div><h3>${i ? "Citing works" : "References"} · ${num(i ? w.cited_by_count : w.referenced_works.length)}</h3>${r.status === "fulfilled" ? r.value.results.map(card).join("") || "No results." : "Live list unavailable. " + esc(r.reason.message)}</div>`;
    el("tree").innerHTML =
      '<div class="flow">' +
      results.map(column).join("") +
      "</div>" +
      annual([
        id,
        [],
        Object.fromEntries(
          w.counts_by_year.map((x) => [x.year, x.cited_by_count]),
        ),
      ]);
    status.innerHTML = `OpenAlex · first 100 per side. <a href="https://openalex.org/${encodeURIComponent(id)}" target="_blank" rel="noopener">Full record ↗</a> · ${btn("Return to sample", "line", p.i)}`;
  } catch (e) {
    status.textContent =
      "Live data unavailable. " + e.message + ". Stored links are still shown.";
  }
}
const remote =
  "https://raw.githubusercontent.com/gisbi-kim/robopaper-atlas/atlas-observations/";
let feed = {},
  watchlist = [],
  latest = false;
function monthly(q) {
  let term = q.q || "",
    match = pattern(term),
    a = P.filter(
      (p) => p.batch && match(p) && (!q.v || q.v === "All" || p.v === q.v),
    ).sort(recent);
  let entries = Object.entries(feed).sort((a, b) =>
      b[1][2].localeCompare(a[1][2]),
    ),
    date =
      entries
        .map((x) => x[1][2])
        .sort()
        .at(-1) || "2026-12-22",
    m = q.month || date.slice(0, 7);
  const selected = entries.filter(
    ([, [v, t, d]]) =>
      d.startsWith(m) &&
      (!q.v || q.v === "All" || v === q.v) &&
      match({ txt: norm(t), words: norm(t).replace(/[^\p{L}\p{N} ]/gu, " ") }),
  );
  const issues = new Map();
  for (let [i, [vol, issue, dt]] of Object.entries(X.issue)) {
    let p = P[i];
    if (!p || !issue || dt.length < 2) continue;
    let k = p.v + " " + vol + "(" + issue + ")";
    if (!issues.has(k)) issues.set(k, []);
    issues.get(k).push(p);
  }
  const recentIssues = [...issues]
    .filter(([k]) => k.includes("("))
    .sort((a, b) => b[1].length - a[1].length)
    .filter(([k, r]) =>
      r.some((p) => X.issue[p.i][2].slice(0, 2).join("-") === "2026-12"),
    );
  const onTopic = selected
    .map(([d]) => D.get(d))
    .filter(Boolean)
    .sort(impact);
  const words = tally(
    selected.flatMap(([, x]) => {
      let ts = norm(x[1])
        .replace(/[^\p{L}\p{N} ]/gu, " ")
        .split(" ");
      return [
        ...new Set(
          ts
            .slice(1)
            .map((t, j) => [ts[j], t])
            .filter((x) => x.every((t) => t.length > 2 && !stop.has(t)))
            .map((x) => x.join(" ")),
        ),
      ];
    }),
  )
    .filter((x) => x[1] >= 2)
    .slice(0, 12);
  page(
    "This month in robotics",
    `Journal watch · Crossref records by first deposit date. The feed can include online-first items outside the indexed Atlas. ${latest ? "Latest available feed" : "Bundled snapshot"} through ${esc(date)}.`,
    select(
      "month",
      "Deposit month",
      [...new Set(entries.map((x) => x[1][2].slice(0, 7)))].sort().reverse(),
      m,
    ) +
      select(
        "v",
        "Journal",
        ["All", ...new Set(entries.map((x) => x[1][0]))],
        q.v,
      ) +
      input("q", "Watch phrase", term, "SLAM | localization"),
    `<div class="row">${btn("Save watch on device", "save", term, "light")}<a class="btn light" href="${remote}feed.xml">Journal RSS ↗</a><a class="btn light" href="#tab=history">Rising papers →</a></div><div class="row">${watchlist.map((t) => btn(t + " · " + entries.filter(([, [v, x, d]]) => d.startsWith(m) && pattern(t)({ txt: norm(x), words: norm(x).replace(/[^\p{L}\p{N} ]/gu, " ") })).length, "watch", t, "light") + btn("×", "remove", t)).join("")}</div><div id="status"></div>` +
      stats([
        ["New deposits", num(selected.length)],
        ["Indexed matches", num(onTopic.length)],
        ["Journals", new Set(selected.map((x) => x[1][0])).size],
      ]) +
      (words.length
        ? box(
            "Recurring title phrases",
            `<div class="row">${words.map(([w, n]) => btn(w + " · " + n, "watch", w, "light")).join("")}</div>`,
          )
        : "") +
      (onTopic.length
        ? box("Most cited indexed matches", paperTable(onTopic.slice(0, 5)))
        : "") +
      box(
        "Journal watch",
        table(
          ["Title", "Journal", "Vol / issue", "Deposited"],
          selected.map(([d, [v, t, date, iss]]) => [
            D.has(d)
              ? titleBtn(t, "paper", D.get(d).i)
              : `<a target="_blank" rel="noopener" href="https://doi.org/${esc(encodeURI(d))}">${rich(t)} ↗</a>`,
            esc(v),
            esc(iss || "Online"),
            esc(date),
          ]),
        ),
      ) +
      box(
        "December 2026 · indexed issue selections",
        `<div class="row">${recentIssues.map(([k, r]) => btn(k + " · " + r.length, "issue", r[0].i, "light")).join("")}${btn("RAM 33(4) · 18", "issue", "ram", "light")}</div><div id="issueList"></div>`,
      ) +
      papers(a, "December Atlas additions & RAM issue"),
  );
}
function detail(p) {
  let extra = X.issue[p.i],
    w = X.works[p.i],
    k = p.d || p.t;
  let stamps = [
    ["2026-10-17", prev[k]],
    ...historyData.map((x) => [x.date, x.data[k]]),
  ].filter((x) => x[1]);
  el("body").innerHTML =
    `<h2>${link(p)}</h2><p>${esc(p.v)} · ${p.y} ${extra ? " · " + esc(extra.slice(0, 2).filter(Boolean).join("/")) : ""} ${esc(p.extra)}</p>` +
    stats([
      ["Citations", num(p.c)],
      ["Rank", p.rank ? num(p.rank) + " / " + num(p.total) : "—"],
      ["Percentile", num(p.percent)],
      ["Tied papers", num(p.ties)],
    ]) +
    `<p>${esc(p.source)} · ${p.rank ? "Comparison within " + esc(p.v) + " " + p.y + " among papers with counts." : "Citation rank unavailable."}</p><div class="row">${author(
      p,
    )
      .map((n) => btn(n, "name", n, "light"))
      .join("")}</div>` +
    `<div class="row">${btn("Open genealogy", "line", p.i, "light")}${btn("Find similar venues", "fit", p.t, "light")}<a href="../explorer.html?q=${encodeURIComponent(p.t.split(",")[0])}" target="_blank" rel="noopener">Full Explorer ↗</a></div>` +
    annual(w) +
    (stamps.length > 1
      ? box(
          "Stored citation counts",
          table(
            ["Observation", "Source", "Count"],
            stamps.map(([d, [n, s]]) => [esc(d), esc(s), num(n)]),
          ),
        )
      : "") +
    (X.geo[p.i]
      ? box(
          "Reported affiliations",
          X.geo[p.i]
            .map(([c, n]) =>
              btn((n ? n + " · " : "") + country(c), "country", c),
            )
            .join("<br>"),
        )
      : "");
  if (!el("detail").open) el("detail").showModal();
  el("detail").scrollTop = 0;
}
let supplements = [],
  enriched = false;
function addLinksButton() {
  if (
    !["impact", "map", "lineage"].includes(state().tab) ||
    !supplements.length ||
    el("loadExtra")
  )
    return;
  const button = document.createElement("button");
  button.className = "light";
  button.id = "loadExtra";
  button.textContent = enriched
    ? "Monthly OpenAlex records included"
    : "Include monthly OpenAlex records";
  button.disabled = enriched;
  el("panel").querySelector("form").after(button);
  button.onclick = async () => {
    button.disabled = true;
    button.textContent = "Loading monthly data…";
    try {
      const blocks = await Promise.all(
        supplements.map(async (name) => {
          let res = await fetch(remote + name);
          if (!res.ok) throw Error();
          return new Response(
            res.body.pipeThrough(new DecompressionStream("gzip")),
          ).json();
        }),
      );
      const ids = new Map(
        Object.entries(X.works).map(([i, x]) => [x[0], Number(i)]),
      );
      for (const data of blocks)
        for (const [doi, [id]] of Object.entries(data))
          if (D.has(doi)) ids.set(id, D.get(doi).i);
      for (const data of blocks)
        for (const [doi, [id, refs, series, places, date]] of Object.entries(
          data,
        )) {
          const i = D.get(doi)?.i;
          if (i == null) continue;
          const stored = X.works[i];
          X.works[i] = [
            id,
            [
              ...new Set([
                ...(stored?.[1] || []),
                ...refs.filter((k) => ids.has(k)).map((k) => ids.get(k)),
              ]),
            ],
            { ...(stored?.[2] || {}), ...series },
            refs.length,
            date,
          ];
          if (places.length) X.geo[i] = places;
        }
      enriched = true;
      render();
    } catch {
      button.textContent = "Retry monthly lookup";
      button.disabled = false;
    }
  };
}
function render() {
  seq++;
  visible = [];
  const q = state();
  if (el("detail").open) el("detail").close();
  el("tabs").innerHTML = Object.entries(views)
    .map(
      ([k, n]) =>
        `<a ${k === q.tab ? 'aria-current="page"' : ""} href="#tab=${k}">${n}</a>`,
    )
    .join("");
  document.title = views[q.tab] + " · RoboPaper Atlas";
  try {
    ({
      trends,
      impact: citations,
      people: profile,
      venues,
      gaps,
      map: mapView,
      lineage: genealogy,
      monthly,
      history: historyView,
    })[q.tab](q);
    addLinksButton();
  } catch (e) {
    console.error(e);
    el("panel").innerHTML =
      '<p>Could not load this selection. <a href="#tab=trends">Reset filters</a></p>';
  }
}
document.addEventListener("submit", (e) => {
  if (e.target.id !== "filters") return;
  e.preventDefault();
  let q = Object.fromEntries(new FormData(e.target));
  if (q.name && q.name !== (state().name ?? "Giseop Kim")) {
    delete q.with;
    delete q.person;
  }
  if (+q.from > +q.to) [q.from, q.to] = [q.to, q.from];
  go({ tab: state().tab, ...q });
});
document.addEventListener("change", (e) => {
  if (e.target.id === "time") go({ ...state(), to: e.target.value });
});
document.addEventListener("click", (e) => {
  let b = e.target.closest("button,[data-country]");
  if (!b) return;
  if (b.id === "more") {
    shown += 50;
    let scroll = el("pt").firstChild.scrollTop;
    el("pt").innerHTML = paperTable(visible.slice(0, shown));
    el("pt").firstChild.scrollTop = scroll;
    b.hidden = shown >= visible.length;
    return;
  }
  let { key: k, val: v, country: c } = b.dataset,
    q = state();
  if (c) {
    k = "country";
    v = c;
  }
  if (k === "paper") detail(P[v]);
  if (k === "name") go({ tab: "people", name: v });
  if (k === "line")
    go({
      tab: "lineage",
      q: P[v].t,
      ...(P[v].d ? { doi: P[v].d } : { id: v }),
    });
  if (k === "live") {
    seq++;
    live(P[v]);
  }
  if (k === "intent") {
    seq++;
    contextLinks(P[v]);
  }
  if (k === "fit") go({ tab: "venues", text: v });
  if (k === "venue") go({ tab: "impact", v });
  if (k === "gap") go({ ...q, b: v });
  if (k === "watch") go({ ...q, q: v });
  if (k === "trend") go({ ...q, a: v });
  if (k === "org") go({ ...q, org: v });
  if (k === "country")
    go(
      q.tab === "map"
        ? { ...q, country: v, org: "" }
        : { tab: "map", country: v },
    );
  if (k === "csv") csv();
  if (k === "issue") {
    let a = P.filter((p) =>
      v === "ram"
        ? p.batch === 15
        : p.v === P[v].v &&
          X.issue[p.i] &&
          X.issue[p.i][0] === X.issue[v][0] &&
          X.issue[p.i][1] === X.issue[v][1],
    );
    el("issueList").innerHTML = paperTable(a.sort(impact));
  }
  if (k === "save" || k === "remove") {
    if (k === "save") v = el("filters").elements.q.value.trim();
    if (!v) {
      el("status").textContent = "Enter a phrase to save.";
      return;
    }
    try {
      watchlist =
        k === "remove"
          ? watchlist.filter((s) => s !== v)
          : [...new Set([v, ...watchlist])].slice(0, 25);
      localStorage.setItem("atlas-watches", JSON.stringify(watchlist));
      if (k === "save") go({ ...q, q: v });
      else render();
    } catch {
      el("status").textContent = "Device storage unavailable.";
    }
  }
});
async function archive() {
  try {
    let manifest = await jsonRequest(remote + "archive.json");
    supplements = [
      ...new Set(
        Object.values(manifest)
          .map((x) => x[2])
          .filter((s) => /^links-[01]\.gz$/.test(s)),
      ),
    ];
    addLinksButton();
    const months = group(
      Object.keys(manifest)
        .filter((k) => /^\d{4}-\d\d-[01]\.gz$/.test(k))
        .sort(),
      (k) => k.slice(0, 7),
    );
    if (!months.size) return;
    const latestMonths = [...months].slice(-2);
    for (let [month, files] of latestMonths) {
      const data = {};
      for (let file of files) {
        const response = await fetch(remote + file);
        if (!response.ok) throw Error();
        const part = await new Response(
          response.body.pipeThrough(new DecompressionStream("gzip")),
        ).json();
        Object.assign(data, part);
      }
      historyData.push({
        date: manifest[files.at(-1)][0],
        data,
        url: remote + files[0],
        files,
      });
    }
    if (state().tab === "history") render();
  } catch {}
}
async function boot() {
  let [a, b, x, w, o, s] = await Promise.all(
    ["papers0", "papers1", "extra", "world", "october", "baseline"].map(src),
  );
  X = x;
  W = w;
  prev = o;
  historyData = [{ date: "2026-12-22", data: s }];
  P = a.concat(b).map(([v, y, t, a, c, d, vs, u, source, batch, extra], i) => {
    let txt = norm(plain(t));
    return {
      i,
      v,
      y,
      t,
      a,
      c,
      d,
      vs,
      u,
      source: source || (c == null ? "Unavailable" : "Cached"),
      batch,
      extra,
      txt,
      words: txt.replace(/[^\p{L}\p{N} ]/gu, " ").replace(/\s+/g, " "),
    };
  });
  for (let p of P)
    if (!p.d && p.source === "Semantic Scholar") s[p.t] = [p.c, p.source];
  V = [...new Set(P.map((p) => p.v))].sort();
  D = new Map(P.filter((p) => p.d).map((p) => [p.d, p]));
  rank();
  try {
    watchlist = JSON.parse(localStorage.getItem("atlas-watches") || "[]");
    if (!Array.isArray(watchlist)) watchlist = [];
  } catch {}
  try {
    feed = await jsonRequest("data/journal.json");
  } catch {}
  el("scope").textContent =
    `${num(P.length)} papers · ${V.length} venues · 1984–2026`;
  window.addEventListener("hashchange", render);
  render();
  jsonRequest(remote + "journal.json")
    .then((data) => {
      feed = data;
      latest = true;
      if (
        state().tab === "monthly" &&
        el("filters") &&
        !el("filters").contains(document.activeElement) &&
        !el("detail").open
      )
        render();
    })
    .catch(() => {});
  archive();
}
boot().catch((e) => {
  console.error(e);
  el("panel").innerHTML =
    '<p>The index could not load. Try refreshing with a current browser. <a href="../explorer.html">Open Full Explorer</a></p>';
});
async function contextLinks(p) {
  const ticket = seq,
    status = el("status");
  status.textContent = "Looking up citation intent labels…";
  const get = (side) =>
    jsonRequest(
      "https://api.semanticscholar.org/graph/v1/paper/DOI:" +
        encodeURIComponent(p.d) +
        "/" +
        side +
        "?limit=100&fields=title,year,externalIds,intents,isInfluential",
    );
  const parts = await Promise.allSettled(["references", "citations"].map(get));
  if (ticket !== seq) return;
  if (parts.every((x) => x.status === "rejected")) {
    status.textContent =
      "Citation intent data unavailable. The provider may be rate limiting requests. Stored references remain available.";
    return;
  }
  el("tree").innerHTML =
    '<div class="flow">' +
    parts
      .map((part, j) => {
        let head = j ? "Citing works" : "References",
          key = j ? "citingPaper" : "citedPaper";
        if (part.status === "rejected") return `<div>${head} unavailable</div>`;
        return (
          `<div><h3>${head}</h3>` +
          part.value.data
            .map((item) => {
              let x = item[key];
              if (!x?.title) return "";
              let p = D.get((x.externalIds?.DOI || "").toLowerCase()),
                link = p
                  ? titleBtn(p.t, "line", p.i)
                  : `<a href="https://www.semanticscholar.org/paper/${encodeURIComponent(x.paperId)}" target="_blank" rel="noopener">${rich(x.title)}</a>`;
              return `<article>${link}<small>${esc(x.year)} · ${esc(item.intents?.join(", ") || "Intent unknown")} ${item.isInfluential ? " · Influential" : ""}</small></article>`;
            })
            .join("") +
          "</div>"
        );
      })
      .join("") +
    "</div>";
  status.innerHTML =
    "Semantic Scholar · first 100 per direction. Automated intents may include background, method or result. " +
    btn("Return to sample", "line", p.i);
}
