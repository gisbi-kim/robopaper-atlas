(() => {
  "use strict";
  const page = document.body.dataset.page,
    base = ["method", "insights"].includes(page) ? "../" : "";
  const home = "https://team-aprl.github.io/",
    key = "robopaper-atlas.lang";
  const pages = [
    ["home", "Home", "index.html"],
    ["explorer", "Explorer", "explorer.html"],
    ["year", "By year", "by_year.html"],
    ["network", "Network", "coauthor_network.html"],
    ["insights", "Insights", "insights/"],
    ["dataset", "Dataset", "dataset_preview.html"],
  ];
  const current =
    { methods: "network", method: "insights", lens: "explorer" }[page] || page;
  const nav = document.createElement("div");
  nav.className = "aprl";
  nav.innerHTML = `<div class="strip"><a href="https://www.dgist.ac.kr/eng/" class="dgist">DGIST</a><a href="${home}">APRL DGIST ↗</a><a href="https://github.com/gisbi-kim/robopaper-atlas">GitHub ↗</a><div class="langs"><button type="button" lang="ko" id="aprl-ko">한국어</button><button type="button" lang="en" aria-label="English" id="aprl-en">EN</button></div></div>
<div class="mainline"><a class="lockup" href="${base}index.html"><img alt="" src="${base}aprl/avatar.png"><span><strong>APRL</strong><small>RoboPaper Atlas</small></span></a>
<div class="links" role="navigation" aria-label="Atlas">${pages.map(([k, n, p]) => `<a href="${base}${p}" ${k === current ? 'aria-current="page"' : ""} ${k === "insights" && current !== k ? 'target="_blank" rel="noopener"' : ""}>${n}</a>`).join("")}<a class="excel" href="${base}robopaper_atlas_all.xlsx" download>Excel ↓</a></div></div>`;
  document.body.prepend(nav);
  if (page === "network") {
    const box = document.querySelector("#info");
    const toggle = document.createElement("button");
    toggle.className = "fold-panel";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-controls", "info");
    toggle.textContent = "−";
    toggle.setAttribute("aria-label", "Collapse controls");
    box.prepend(toggle);
    toggle.onclick = () => {
      const collapsed = box.classList.toggle("collapsed");
      toggle.setAttribute("aria-expanded", String(!collapsed));
      toggle.setAttribute(
        "aria-label",
        collapsed ? "Expand controls" : "Collapse controls",
      );
      toggle.textContent = collapsed ? "+" : "−";
    };
  }
  let language = "en";
  const label = (s) =>
    Object.hasOwn(window.atlasLocales[language], s)
      ? window.atlasLocales[language][s]
      : undefined;
  const rules = [
    [
      /^(.*)Click to solo this venue \(click again to restore all\)$/,
      "$1누르면 이 학회·저널만 선택하고 다시 누르면 전체로 돌아가.",
    ],
    [/^Community (\d+)$/, "연구 집단 $1"],
    [/^\(([\d,]+) members\)$/, "($1명)"],
    [/^\((\d+), ([\d,]+) cites\)$/, "($1년, 인용 $2회)"],
    [
      /^Live data unavailable\. (.*)\. Stored links are still shown\.$/,
      "실시간 조회에 실패했어. 저장된 연결은 유지돼. ($1)",
    ],
    [/^Live list unavailable\. (.*)$/, "실시간 목록을 불러오지 못했어. ($1)"],
    [/^(.+) · ([\d,]+) citations$/, "$1 · 인용 $2회"],
    [/^([\d.]+)% of papers$/, "전체의 $1%"],
    [/^Citations · RoboPaper Atlas$/, "인용 분석 · RoboPaper Atlas"],
    [/^Showing (.+) \/ (.+) papers$/, "전체 $2편 중 $1편 표시"],
    [
      /^(.+) papers · (.+) with abstracts · top (.+) of (.+) unique terms · click a word to add to title filter$/,
      "논문 $1편 · 초록 $2편 · 고유 단어 $4개 중 상위 $3개 · 누르면 제목 필터에 추가돼.",
    ],
    [
      /^(.+) papers · 0 with indexed abstracts$/,
      "논문 $1편 · 색인된 초록 없음",
    ],
    [
      /^([0-9,]+) papers · (\d+) venues · (.+)$/,
      "논문 $1편 · 학회·저널 $2곳 · $3",
    ],
    [/^([\d,]+) authors · (.+) co-author pairs$/, "저자 $1명 · 공저자 $2쌍"],
    [
      /^\(≥ (\d+) papers, ≥ (\d+) collabs\)$/,
      "(논문 $1편 이상, 공동 논문 $2편 이상)",
    ],
    [/^([▸▾]) Communities(.*)$/, "$1 연구 집단$2"],
    [
      /^(\d+) papers · (\d+) co-authors in view · last (\d+)$/,
      "논문 $1편 · 화면 내 공저자 $2명 · 최근 발표 $3년",
    ],
    [/^(\d+) papers · last active (\d+)$/, "논문 $1편 · 최근 발표 $2년"],
    [/^Co-authors \((\d+)\):$/, "공저자 $1명"],
    [
      /^(\d+) communities · sizes (.+) · median (.+) · \+(.+) in misc$/,
      "연구 집단 $1개 · 규모 $2명 · 중앙값 $3명 · 기타 $4명",
    ],
    [/^(\d+) total collaborations$/, "공동 연구 $1건"],
    [
      /^(\d+) of (\d+) currently visible at edge threshold (\d+)$/,
      "최소 $3편 기준 $2명 중 $1명 표시",
    ],
    [/^(\d+) cols$/, "열 $1개"],
    [/^([\d,]+) rows$/, "행 $1개"],
    [/^([\d,]+) rows · showing first 30$/, "전체 $1행 중 첫 30행"],
    [
      /^\+ (.+) more rows — download the xlsx to see all (.+)\.$/,
      "나머지 $1행 포함 전체 $2행은 엑셀에서 확인할 수 있어.",
    ],
    [
      /^Summary covers all matches\..*only the ([\d,]+) sampled OpenAlex histories\.$/,
      "요약 통계는 검색 결과 전체 기준이야. 초기 영향력은 2024년 이후 상위 10%, 꾸준한 인용과 뒤늦은 주목은 OpenAlex 이력 표본 $1편만 사용해.",
    ],
    [/^Citations · (.+) measured$/, "인용 수 · $1편 확인"],
    [/^(.+) authors$/, "$1 저자"],
    [
      /^Among shared names, (.+?) appeared in (.+?) first and (.+?) in (.+?) first within this selection\. Others first appeared in the same year\.$/,
      "선택 범위에서 공통 저자 중 $1명은 $2, $3명은 $4에 먼저 발표했어. 나머지는 같은 해에 처음 발표했어.",
    ],
    [
      /^Observed \/ expected · (.+?) · Median citations · (.+)$/,
      "관측 / 기대 · $1 · 인용 수 중앙값 · $2",
    ],
    [
      /^Grey · no mapped data Light to dark · 1 to (.+) papers \(log scale\) Orange · selected\. Boundaries from Natural Earth\.$/,
      "회색은 자료 없음, 주황색은 선택 지역이야. 1~$1편을 로그 척도로 표시하며 색이 진할수록 논문이 많아. 경계 자료는 Natural Earth에서 가져왔어.",
    ],
    [/^Through (\d{4})$/, "$1년까지"],
    [
      /^OpenAlex sample · (.+) of (.+) references linked inside Atlas\.$/,
      "OpenAlex 표본 · 참고문헌 $2편 중 $1편이 아틀라스 내부에서 연결돼.",
    ],
    [
      /^Journal watch · Crossref records by first deposit date\..*through (.+)\.$/,
      "Crossref 최초 등록일 기준이야. 아직 아틀라스에 없는 온라인 선공개 논문도 포함될 수 있어. 자료 기준일 $1.",
    ],
    [/^([\d,]+) days$/, "$1일"],
    [
      /^(.+) · Comparison within (.+) among papers with counts\.$/,
      "$1 · $2에서 인용 수가 확인된 논문끼리 비교했어.",
    ],
    [/^(.+) · Citation rank unavailable\.$/, "$1 · 인용 순위 미확인"],
    [/^(.+ · )([\d,]+) cites$/, "$1인용 $2회"],
    [/^Above (.+) citations$/, "인용 $1회 초과"],
    [/^(.+)% of all papers$/, "전체 논문의 $1%"],
    [/^(.+) papers recorded at zero$/, "인용 0회로 기록된 논문 $1편"],
    [/^(.+) papers · threshold > (.+)$/, "논문 $1편 · 기준 $2회 초과"],
  ];
  function localize(s) {
    if (language === "ko" && s === "Collapse controls") return "조작 패널 접기";
    if (language === "ko" && s === "Expand controls") return "조작 패널 열기";
    const exact = label(s);
    if (exact != null) return exact;
    if (language === "en" || s.length > 470 || !/[a-z]/i.test(s)) return s;
    for (const [pattern, repl] of rules)
      if (pattern.test(s)) return s.replace(pattern, repl);
    const split = s.lastIndexOf(" · ");
    if (split > 0 && label(s.slice(0, split)))
      return label(s.slice(0, split)) + s.slice(split);
    return s;
  }
  const source = new WeakMap();
  const skip =
    'script,style,noscript,svg,canvas,code,.formula,.katex,.atlas-math,.langs,#tbody,#rows,#wordcloud span,#wc,.tt-name,.name,[data-key="name"],[data-key="watch"],.flow article button,button.link[data-key="paper"],a[href^="https://doi.org/"],a[href^="https://scholar.google.com/"],.note:has(>.key),[translate="no"]';
  function update(n) {
    let x = n.parentElement;
    if (
      !x ||
      x.tagName === "TEXTAREA" ||
      !n.nodeValue.trim() ||
      x.closest(skip)
    )
      return;
    const value = n.nodeValue,
      old = source.get(n),
      original = old?.output === value ? old.original : value;
    const text = original.trim().replace(/\s+/g, " ");
    const translated =
      language === "ko" && text === "Citations" && x.closest("#tabs")
        ? "인용 분석"
        : localize(text);
    if (translated === text && !old) return;
    if (x.tagName === "OPTION" && !x.hasAttribute("value")) x.value = x.value;
    const output =
      translated === text
        ? original
        : original.replace(original.trim(), () => translated);
    source.set(n, { output, original });
    if (output !== value) n.nodeValue = output;
  }
  const attrSource = new WeakMap();
  function attributes(x) {
    if (x.closest(skip)) return;
    for (let key of ["placeholder", "aria-label", "title"]) {
      if (!x.hasAttribute(key)) continue;
      const attrs = attrSource.get(x) || {},
        s = x.getAttribute(key),
        old = attrs[key],
        original = old?.output === s ? old.original : s;
      const output = localize(original);
      if (output !== s) {
        attrs[key] = { original, output };
        attrSource.set(x, attrs);
        x.setAttribute(key, output);
      }
    }
  }
  function scan(root) {
    if (root.nodeType === 3) {
      update(root);
      return;
    }
    if (root.nodeType !== 1 || root.closest(skip)) return;
    if (root.matches("option:not([value])")) root.value = root.value;
    const w = document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      {
        acceptNode(n) {
          return n.nodeType === 1 && n.matches(skip)
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT;
        },
      },
    );
    attributes(root);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) update(n);
      else if (
        n.hasAttribute("placeholder") ||
        n.hasAttribute("aria-label") ||
        n.hasAttribute("title")
      )
        attributes(n);
    }
  }
  function change(lang, save = false) {
    language = lang;
    document.documentElement.lang = lang;
    for (const l of ["ko", "en"])
      document
        .getElementById("aprl-" + l)
        .setAttribute("aria-pressed", String(l === lang));
    if (save) {
      try {
        localStorage.setItem(key, lang);
      } catch {}
      const u = new URL(location.href);
      if (u.searchParams.has("lang")) {
        u.searchParams.set("lang", lang);
        history.replaceState(history.state, "", u);
      }
    }
    scan(document.body);
    scan(document.querySelector("title"));
    const links = nav.querySelector(".links"),
      current = links.querySelector("[aria-current]");
    if (links.scrollWidth > links.clientWidth)
      links.scrollLeft =
        current.offsetLeft -
        links.offsetLeft -
        (links.clientWidth - current.offsetWidth) / 2;
  }
  const requested = new URL(location.href).searchParams.get("lang");
  let pref;
  try {
    pref = localStorage.getItem(key);
  } catch {}
  const valid = (l) => l === "ko" || l === "en";
  change(
    valid(requested)
      ? requested
      : valid(pref)
        ? pref
        : navigator.language.startsWith("ko")
          ? "ko"
          : "en",
    valid(requested),
  );
  for (const l of ["ko", "en"])
    document.getElementById("aprl-" + l).onclick = () => change(l, true);
  addEventListener("storage", (e) => {
    if (e.key === key && valid(e.newValue)) change(e.newValue);
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      try {
        let l = localStorage.getItem(key);
        if (valid(l)) change(l);
      } catch {}
    }
  });
  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") update(r.target);
      else if (r.type === "attributes") attributes(r.target);
      else for (const n of r.addedNodes) if (n.isConnected) scan(n);
    }
  });
  observer.observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["placeholder", "aria-label", "title"],
  });
  observer.observe(document.querySelector("title"), {
    childList: true,
    subtree: true,
    characterData: true,
  });
  if (page === "dataset" && window.AtlasRichText) {
    window.AtlasRichText.enhanceDatasetTables();
  }
})();
