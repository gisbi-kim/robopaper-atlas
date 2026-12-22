// Original labels are stable lookup keys. Preserve source text in data records.
window.atlasLocales = {
  ko: {
    "Loading papers…": "논문을 불러오는 중…",
    "Loading abstract keywords…": "초록 키워드를 불러오는 중…",
    "Could not load papers. Please reload the page.": "논문을 불러오지 못했어. 페이지를 새로고침해 봐.",
    "Could not load keywords. Apply the filter again to retry.": "키워드를 불러오지 못했어. 필터를 다시 적용해 봐.",
    "No selected keyword": "선택한 키워드 없음",
    "Copied ✓": "복사 완료 ✓",
    "RoboPaper Atlas — 40+ years of robotics papers":
      "RoboPaper Atlas — 로봇 연구 40년",
    "Papers (deduped)": "논문 수 · 중복 제외",
    Venues: "학회·저널",
    Years: "수록 기간",
    "CoRL 2026 abstracts": "CoRL 2026 초록",
    Explore: "둘러보기",
    "Research Insights ↗": "연구 인사이트 ↗",
    "Full Explorer": "논문 검색",
    MAIN: "전체",
    "All 114k+ papers. Filter by year / venue / min-citations, search title & author, sort any column, paginate. Hover a title to preview its abstract.":
      "연도·학회·저널·최소 인용 수로 범위를 좁히고 제목과 저자를 검색할 수 있어. 열을 눌러 정렬하거나 제목 위에 마우스를 올려 초록을 확인해 봐.",
    "Open →": "열기 →",
    "Papers by Year": "연도별 논문",
    "Annual paper counts per venue. Stacked, grouped, and line views — see the rise of RA-L, the steady growth of ICRA/IROS.":
      "학회·저널별 발표 논문 수를 누적 막대, 그룹 막대, 꺾은선 그래프로 비교해 봐.",
    "Co-author Network": "공저자 네트워크",
    "33,469 researchers connected by 97,183 co-authored-paper edges. Search a name, jump to their node, and reveal 1st / 2nd / 3rd-degree collaborators.":
      "연구자 33,469명과 공저 관계 97,183쌍을 탐색해 봐. 이름을 검색하면 해당 연구자를 중심으로 1~3단계 협업 관계를 볼 수 있어.",
    "Robotics Paper Phylogeny": "로봇 논문 계통도",
    "The original robotics-paper taxonomy / phylogeny browser used as the comparison vocabulary for the iSpaRo explorer.":
      "iSpaRo 탐색기의 분류 기준이 된 로봇 연구 분야별 계통도야.",
    "SLAM Paper Phylogeny": "SLAM 논문 계통도",
    "A SLAM-focused paper taxonomy browser, organized around mapping, localization, front-end, back-end, and system-flow perspectives.":
      "지도 작성, 위치 추정, 프런트엔드, 백엔드와 전체 시스템 흐름을 기준으로 SLAM 논문을 탐색해 봐.",
    "iSpaRo Taxonomy Explorer": "iSpaRo 분류 탐색기",
    "A separate hosted explorer for 154 iSpaRo papers: technical taxonomy, curated reading groups, and color-coded abstract sentence roles.":
      "iSpaRo 논문 154편을 기술 분류와 추천 읽기 목록으로 살펴볼 수 있어. 초록은 문장 역할별로 색을 구분했어.",
    "Conference Location Globe": "학회 개최지 지구본",
    "Where ICRA and IROS have been held — an interactive 3D globe of host cities, year by year.":
      "역대 ICRA와 IROS 개최 도시를 연도별로 보여주는 3D 지구본이야.",
    "CVML Paper Atlas": "컴퓨터 비전·머신러닝 아틀라스",
    "A sibling atlas for computer vision and machine learning papers, built as a companion literature explorer.":
      "컴퓨터 비전과 머신러닝 논문을 검색할 수 있는 자매 사이트야.",
    "Download the dataset": "데이터 다운로드",
    "📊 Excel (.xlsx)": "📊 엑셀 (.xlsx)",
    "5 sheets · 114,892 papers · 61 MB": "시트 5개 · 논문 114,892편 · 61 MB",
    "👁 Preview": "👁 미리보기",
    "first rows of every sheet": "각 시트 첫 행 보기",
    "Data sources & method": "데이터 출처와 집계 방법",
    "Paper metadata (title, authors, year, DOI, pages) is harvested from":
      "제목, 저자, 연도, DOI, 페이지 정보는",
    "/ Crossref / OpenAlex, supplemented by official RSS and PMLR proceedings; abstracts and topic concepts include data from":
      "/ Crossref / OpenAlex에서 수집하고 RSS와 PMLR 공식 논문집으로 보완했어. 초록과 주제에는",
    ". Duplicates across venues (e.g., a RA-L paper presented at ICRA) are collapsed via DOI + (normalized title, year) matching, with journals taking priority over conferences.":
      "자료도 포함돼. 학회와 저널에 중복 등재된 논문은 DOI와 정규화한 제목·연도로 대조해 저널을 우선했어.",
    "The dataset update date is shown in each view and in the Excel":
      "갱신일은 각 화면과 엑셀의",
    "sheet. On 2026-12-22, 113,353 counts were refreshed via OpenAlex, Semantic Scholar or Crossref. 695 retained prior counts and 844 have no count. Recent journal records are supplemented by OpenAlex when DBLP is unavailable.":
      "시트에서 확인할 수 있어. 2026년 12월 22일 OpenAlex, Semantic Scholar, Crossref로 인용 수 113,353건을 갱신했어. 695건은 이전 값이고 844건은 미확인이야. DBLP에 없는 최신 저널 정보는 OpenAlex로 보완했어.",
    Venue: "학회·저널",
    Source: "출처",
    Since: "시작 연도",
    "Update / refresh": "데이터 갱신",
    "Citations drift and new papers appear. See":
      "인용 수와 새 논문은 계속 바뀌어.",
    "for the one-line prompt to re-run the pipeline, or": "에서 갱신 명령을,",
    "for full pipeline docs.": "에서 전체 수집 절차를 확인할 수 있어.",
    "Built with Python (requests / pandas / openpyxl) and Chart.js. Source:":
      "Python(requests, pandas, openpyxl)과 Chart.js로 제작했어. 소스 코드",
    "Citations checked 2026-12-22 · 113,353 refreshed · 695 cached · 844 unavailable. Hover over a count for its source. Counts vary across indexes.":
      "인용 수 확인일 2026-12-22 · 갱신 113,353건 · 이전 값 695건 · 미확인 844건. 인용 수 위에 마우스를 올리면 출처가 보여. 색인마다 인용 수가 다를 수 있어.",
    "DBLP + Crossref + OpenAlex + official proceedings + conference programmes · 114,892 papers (DOI-deduped) · 1984 ~ 2026 · Filter · Sort · Search":
      "DBLP + Crossref + OpenAlex + 공식 논문집·학회 프로그램 · 중복 제외 114,892편 · 1984~2026 · 필터·정렬·검색",
    "How to refresh? ↻": "갱신 방법 ↻",
    "HRI and ISMAR added 2026-12-20 ·": "HRI·ISMAR 추가 2026-12-20 ·",
    "Journal update 2026-12-22 (+286)": "저널 갱신 2026-12-22 (+286)",
    "Conference papers": "학회 논문",
    "Journal papers": "저널 논문",
    "Conferences only": "학회만 보기",
    "Journals only": "저널만 보기",
    "All conferences": "학회 전체",
    "All journals": "저널 전체",
    Total: "전체",
    "Max citations": "최대 인용 수",
    "Mean citations": "평균 인용 수",
    "+ Compare mode": "+ 비교 모드",
    "Share y-axis between A and B": "A와 B의 세로축 범위 통일",
    "Add a second filter zone to compare two trends side by side":
      "두 번째 필터를 추가해 두 추세를 나란히 비교해 봐.",
    Filters: "필터",
    Year: "연도",
    "Min citations": "최소 인용 수",
    "Title:": "제목",
    "Author:": "저자",
    Apply: "적용",
    Reset: "초기화",
    overlay: "겹쳐 보기",
    "Per-venue lines (overlaid) — easier to compare growth curves than the stack.":
      "학회·저널별 선을 겹쳐 성장 추세를 비교할 수 있어.",
    "Venue comparison": "학회·저널 비교",
    "— three angles on venue impact for the current filter. 1 rewards any one mega-cited paper; 2 asks where the biggest hits live; 3 asks for consistent depth of high-cited work.":
      "선택 범위에서 인용 규모와 분포, 저자 수, 논문 길이를 비교해 봐.",
    "Σ cited_by_count. Volume — a single big hit can dominate.":
      "인용 수의 합계야. 인용이 매우 많은 한 편이 전체를 좌우할 수 있어.",
    "Σ / #. Normalises for venue size; still biased by mega-hits.":
      "총인용 수를 논문 수로 나눈 값이야. 규모 차이를 보정하지만 극단값에 민감해.",
    'Middle paper\'s cites. Outlier-resistant — the "typical paper".':
      "인용 순서로 정렬한 가운데 값이야. 극단값의 영향을 덜 받아.",
    "Largest h with h papers each ≥ h cites. Consistent depth.":
      "인용 수가 h 이상인 논문이 h편 이상일 때 가능한 가장 큰 h야.",
    "# of top-K most-cited papers from each venue — where the hits concentrate.":
      "인용 수 상위 K편 중 각 학회·저널에 속한 논문 수야.",
    "Team size culture. Low = solo / small-group, high = mass-collab culture.":
      "평균 저자 수로 소규모 연구와 대규모 협업의 비중을 가늠해 봐.",
    "Mean page length per venue. Thin black":
      "학회·저널별 평균 페이지 수야. 검은색",
    "±1σ pin": "±1σ 표시",
    "shows within-venue variance. Clipped to 2–50 pages (IJRR · T-RO: up to 100) to filter out early-access placeholders and DBLP proceedings-span artifacts.":
      "는 표준편차를 뜻해. 오류를 줄이기 위해 2~50쪽만 집계했어. IJRR과 T-RO는 100쪽까지 포함했어.",
    "Word cloud": "워드 클라우드",
    "top terms across the abstracts of the current filter — pick an author + year range to see what they write about":
      "선택한 논문 초록의 주요 단어야. 저자와 연도를 좁혀 연구 주제를 살펴봐.",
    "Click a word to add it to the title filter.":
      "단어를 누르면 제목 필터에 추가돼.",
    "Citation stats": "인용 통계",
    "computed on the current filter result — respects year range, venue selection, min-citations, and search":
      "연도, 학회·저널, 최소 인용 수, 검색어를 모두 반영했어.",
    mean: "평균",
    median: "중앙값",
    "std dev": "표준편차",
    "Tip: search an author name and narrow the year range to see that author's stats for the chosen period only.":
      "저자명을 입력하고 연도 범위를 좁히면 해당 기간의 연구 실적만 볼 수 있어.",
    "Paper list": "논문 목록",
    '(click column header to sort · "also:..." = same paper also listed in that venue)':
      "(열 제목을 누르면 정렬돼. “also”는 같은 논문이 함께 등재된 곳이야.)",
    "# pages": "쪽수",
    Title: "제목",
    Authors: "저자",
    Cites: "인용 수",
    "per page": "페이지당",
    "« First": "« 처음",
    "‹ Prev": "‹ 이전",
    "Next ›": "다음 ›",
    "Last »": "마지막 »",
    "DBLP + Crossref + OpenAlex · 1984 ~ 2026 · 114,892 papers (DOI-deduped)":
      "DBLP + Crossref + OpenAlex · 1984~2026 · 중복 제외 114,892편",
    "Data as of 2026-12-22": "2026-12-22 기준",
    "Co-authorship network": "공저자 네트워크",
    "Edge threshold": "최소 공동 논문 수",
    "Layout spread": "노드 간격",
    Color: "색상",
    community: "연구 집단",
    year: "연도",
    Restart: "다시 시작",
    Freeze: "일시정지",
    Center: "중앙 정렬",
    "▸ Top 100 hubs (most co-authors)": "▸ 공저자가 많은 연구자 100명",
    "▸ Communities": "▸ 연구 집단",
    "Show 2nd/3rd degree connections": "2·3단계 연결 표시",
    "Node color = author's most recent year":
      "노드 색은 저자의 최근 발표 연도를 나타내.",
    "Node color = research community ·": "노드 색은 연구 집단을 나타내. ·",
    "communities detected via Leiden · hover a node for topic":
      "개 집단을 Leiden으로 찾았어. 노드 위에 마우스를 올리면 주제가 보여.",
    "Node size = # papers · Edge = co-authored papers (WebGL)":
      "노드 크기는 논문 수, 선은 공동 집필 관계를 나타내. (WebGL)",
    "Drag to pan · wheel to zoom · click node to pin · drag node to reposition ·":
      "드래그로 이동 · 휠로 확대 · 노드를 눌러 고정하거나 끌어서 이동 ·",
    "How this works →": "분석 방법 →",
    "Dataset preview — RoboPaper Atlas": "데이터 미리보기 — RoboPaper Atlas",
    "Dataset preview": "데이터 미리보기",
    "First rows of every sheet inside": "엑셀 파일",
    "(61 MB, data as of 2026-12-22) — scan the structure before you download.":
      "의 각 시트 첫 부분이야. 다운로드 전에 구성을 살펴봐. (61 MB, 2026-12-22 기준)",
    "📊 Download full Excel": "📊 엑셀 전체 다운로드",
    "Jump to sheet:": "시트로 이동",
    Home: "홈",
    Explorer: "논문 검색",
    "By year": "연도별",
    Network: "공저자",
    Insights: "인사이트",
    Dataset: "데이터",
    "Excel ↓": "엑셀 ↓",
    "Paper Explorer": "논문 검색",
    "Paper Explorer →": "논문 검색 →",
    "Search four decades of robotics papers by title or author. Compare research topics, citation impact and collaborations across 20 venues.":
      "지난 40여 년간 학회·저널 20곳에서 발표된 로봇 논문을 검색하고 연구 주제, 인용 수, 공동 연구 관계를 비교해 봐.",
    "Research Insights": "연구 인사이트",
    "Full Explorer ↗": "논문 검색 ↗",
    "Grand total": "전체 논문",
    "Peak year": "최다 발표 연도",
    Stacked: "누적 막대",
    Grouped: "그룹 막대",
    Line: "꺾은선",
    "- Compare mode": "− 비교 모드",
    "Change filter B below to contrast against filter A.":
      "아래 필터 B의 조건을 바꿔 A와 비교해 봐.",
    "word 1": "검색어 1",
    "word 2": "검색어 2",
    "word 3": "검색어 3",
    "author name": "저자명",
    "Search author name…": "저자명 검색…",
    "Loading…": "불러오는 중…",
    "fetching coauthor_network.json": "공저자 데이터 불러오는 중",
    Built: "생성일",
    Resume: "계속",
    "No matches": "검색 결과 없음",
    "Top cited papers:": "인용 상위 논문",
    "▾ Top 100 hubs (most co-authors)": "▾ 공저자가 많은 연구자 100명",
    "counts show": "표시된 수는",
    "visible in current view": "현재 보이는 인원",
    "total in community": "집단 전체 인원",
    "— lower the edge slider to reveal more.":
      "이야. 최소 공동 논문 수를 낮추면 더 많이 보여.",
    "Not in current view — try lowering edge threshold":
      "현재 화면에 없어. 최소 공동 논문 수를 낮춰 봐.",
    "Loading the Atlas…": "아틀라스 불러오는 중…",
    "Preparing the local search index…": "검색 색인 준비 중…",
    "Close ×": "닫기 ×",
    "Research tools": "연구 도구",
    "RoboPaper Atlas / December 2026 edition ·":
      "RoboPaper Atlas / 2026년 12월판 ·",
    "Source:": "출처",
    "· generated by": "· 생성 도구",
    Trends: "연구 동향",
    Citations: "인용 수",
    Researchers: "연구자",
    "Topic gaps": "주제 교차",
    "World map": "세계 지도",
    Genealogy: "논문 계보",
    "This month": "이달의 논문",
    Snapshots: "인용 변화",
    "Research trends": "연구 주제별 추세",
    "Compare title matches by year. Pick a topic or type a phrase. Separate synonyms with |. A paper may match several topics.":
      "주제를 고르거나 제목에서 찾을 단어를 입력해 연도별로 비교해 봐. 유사어는 | 로 구분해. 한 논문이 여러 주제에 포함될 수 있어.",
    "Topic A": "주제 A",
    "Topic B": "주제 B",
    "Topic C": "주제 C",
    All: "전체",
    From: "시작 연도",
    Through: "종료 연도",
    "In scope": "분석 범위",
    "Topic shifts · 2021–2023 vs 2024–2026":
      "주제별 변화 · 2021–2023년과 2024–2026년 비교",
    Topic: "주제",
    "Earlier papers": "이전 논문 수",
    "Recent papers": "최근 논문 수",
    "Change (pp)": "변화(%p)",
    "First appearances and peaks": "최초 등장과 정점",
    "First match": "최초 등장",
    "Peak count": "최다 논문 수",
    "Peak share · N ≥ 30": "최고 비중 · N ≥ 30",
    "Annual counts and shares": "연도별 논문 수와 비중",
    "Paper · open details": "논문 · 누르면 상세 보기",
    "Rank / N": "순위 / 전체",
    Percentile: "백분위",
    "Show 50 more": "50편 더 보기",
    "Export all results ↓": "검색 결과 전체 다운로드 ↓",
    "Citation intelligence": "인용 영향력 분석",
    "Ranks use all measured papers in the same venue and year. Ties share a rank and percentile uses the midpoint of each tie. Open a paper to inspect its source.":
      "같은 학회·저널과 연도에서 인용 수가 확인된 논문끼리 비교해. 동점은 같은 순위를 부여하고 백분위는 동점 구간의 중간값을 써. 논문을 누르면 출처를 볼 수 있어.",
    "Author contains": "저자명 일부",
    View: "보기",
    "Early impact": "초기 영향력",
    Evergreen: "꾸준히 인용된 논문",
    "Delayed recognition": "뒤늦게 주목받은 논문",
    "Measured / matches": "인용 확인 / 검색 결과",
    "Median citations": "인용 수 중앙값",
    "Top 1% share": "상위 1% 인용 비중",
    "Top decile in cohort": "동일 집단 상위 10%",
    Definitions: "지표 정의",
    "Citation velocity →": "인용 증가 속도 →",
    "Names are matched as printed. Different people can share a name, and spelling variants may split one profile.":
      "논문에 표기된 이름으로 묶었어. 동명이인이 포함되거나 표기 차이로 한 사람이 여러 명으로 나뉠 수 있어.",
    "Search name or fragment": "이름 전체 또는 일부",
    "Disambiguate by co-author": "공저자로 구분",
    "Find a researcher": "연구자 찾기",
    "Author name": "저자명",
    "Matching names": "일치하는 이름",
    "Reported ID · partial coverage": "저자 식별자 · 일부만 수록",
    Papers: "논문",
    "First listed": "첫 저자",
    "Co-authors": "공저자",
    "Publication history": "논문 발표 이력",
    "Topics over time": "시기별 연구 주제",
    Collaborators: "공동 연구자",
    Name: "이름",
    "First–last": "최초~최근",
    "Potential collaborators": "협업 후보",
    "Shared title terms, with no joint paper in this collection. Score discounts prolific authors.":
      "수록 논문에서 공저 이력이 없고 제목의 주요 단어가 겹치는 연구자야. 논문 수가 많을수록 점수를 낮춰 보정했어.",
    Matches: "일치 건수",
    Score: "점수",
    "Venue profile": "학회·저널별 실적",
    "Median percentile": "백분위 중앙값",
    "Venue intelligence": "학회·저널 비교",
    "Compare publication volume, citation distributions and overlap. Enter a draft title or abstract for a local title-similarity search.":
      "발표량, 인용 분포와 저자 중복을 비교해 봐. 초안 제목이나 초록을 입력하면 브라우저에서 유사한 제목을 찾아.",
    "Venue A": "학회·저널 A",
    "Venue B": "학회·저널 B",
    "Limit to topic": "주제 제한",
    "Where should I submit?": "어디에 투고할까?",
    "Paste a draft title or abstract": "초안의 제목이나 초록을 붙여 넣어 봐",
    Compare: "비교",
    "Venues of the closest matches": "유사 논문이 발표된 학회·저널",
    "Up to 50 title matches by cosine similarity of distinct words. Venue frequency reflects corpus size. Acceptance chances are unknown.":
      "제목에 쓰인 단어의 코사인 유사도로 최대 50편을 골랐어. 발표 빈도는 수록 규모에 영향을 받고 채택 확률을 알려주지는 않아.",
    "Shared names": "공통 저자명",
    "Jaccard overlap": "자카드 유사도",
    "Venue growth and concentration": "학회·저널별 성장과 집중도",
    "First 3 years": "처음 3년",
    "Last 3 years": "최근 3년",
    Change: "변화",
    "Top 1% citation share": "상위 1% 인용 비중",
    "All venues": "전체 학회·저널",
    Measured: "인용 확인",
    "Mean cites": "평균 인용 수",
    Median: "중앙값",
    "Authors / paper": "편당 저자 수",
    "Top topic": "최다 주제",
    "Shared authors · first appearances": "공통 저자별 최초 발표",
    "Inspect the intersection of two title queries. The expected count assumes independent topic matches. Sparse results can reflect terminology and coverage.":
      "두 검색어가 모두 등장하는 논문을 찾아봐. 두 주제가 서로 독립이라고 가정해 기대 편수를 계산했어. 용어와 수록 범위에 따라 결과가 적을 수 있어.",
    Both: "두 주제 모두",
    Expected: "기대 편수",
    Intersection: "교집합",
    "Other intersections with A": "주제 A와 겹치는 다른 주제",
    Together: "동시 등장",
    "Authors at the intersection": "두 주제를 함께 다룬 저자",
    "No matching records in this selection.": "조건에 맞는 결과가 없어.",
    "Reported affiliations at publication. Coverage varies by venue and year. Each paper counts once per country or institution. Names are approximate and may have variants.":
      "발표 당시 소속을 기준으로 집계했어. 학회·저널과 연도에 따라 수록률이 다르고 기관명이 여러 방식으로 표기될 수 있어. 한 논문은 국가나 기관마다 한 번씩 집계해.",
    Country: "국가",
    "All countries": "전체 국가",
    "Affiliated papers": "소속 확인 논문",
    Coverage: "수록률",
    "Countries / regions": "국가·지역",
    "Selected papers": "선택한 논문",
    "Country coverage": "국가별 수록 현황",
    Share: "비중",
    "International collaboration": "국제 공동 연구",
    "Country pair": "국가 쌍",
    Institutions: "기관",
    "Affiliation · select for papers": "소속 · 누르면 논문 보기",
    "Industry · name-based estimate": "산업계 · 기관명 기준 추정",
    "Follow documented references in either direction. Citation links alone cannot establish technical inheritance or criticism.":
      "참고문헌과 이 논문을 인용한 후속 연구를 양방향으로 살펴봐. 인용 관계만으로 기술 계승이나 비판 여부를 판단하기는 어려워.",
    "Paper title or DOI": "논문 제목 또는 DOI",
    Search: "검색",
    "Paper details": "논문 상세",
    "Load live references & citing works": "참고문헌과 인용 논문 실시간 조회",
    "Citation intents": "인용 의도",
    "No indexed links in the sample.": "표본에서 확인된 연결이 없어.",
    "Looking up OpenAlex…": "OpenAlex 조회 중…",
    "Looking up citation intent labels…": "인용 의도 조회 중…",
    "Full record ↗": "전체 기록 ↗",
    "Citation intent data unavailable. The provider may be rate limiting requests. Stored references remain available.":
      "인용 의도를 받지 못했어. 제공처가 요청량을 제한했을 수 있어. 저장된 참고문헌은 볼 수 있어.",
    "This month in robotics": "이달의 로봇 연구",
    "Deposit month": "등록 월",
    Journal: "저널",
    "Watch phrase": "관심 검색어",
    "Save watch on device": "이 기기에 검색어 저장",
    "Journal RSS ↗": "저널 RSS ↗",
    "Rising papers →": "인용 증가 논문 →",
    "New deposits": "신규 등록",
    "Indexed matches": "아틀라스 수록 논문",
    Journals: "저널 수",
    "Recurring title phrases": "제목에 자주 등장하는 표현",
    "Most cited indexed matches": "수록 논문 중 인용 상위 논문",
    "Journal watch": "저널 신규 등록",
    "Vol / issue": "권·호",
    Deposited: "등록일",
    "December 2026 · indexed issue selections":
      "2026년 12월 · 수록된 주요 저널 호",
    "Enter a phrase to save.": "저장할 검색어를 입력해 줘.",
    "Device storage unavailable.": "브라우저 저장소를 사용할 수 없어.",
    "Citation snapshots": "시점별 인용 변화",
    "Only matching papers measured by the same index at both dates are compared. Changes can include indexing corrections. Rates are normalized to 30 days.":
      "두 시점에 같은 색인에서 인용 수가 확인된 논문끼리 비교해. 색인 정정도 변화에 포함될 수 있어. 증가 속도는 30일 기준이야.",
    "Ending snapshot": "비교 종료 시점",
    Index: "색인",
    Interval: "기간",
    "Comparable papers": "비교 가능 논문",
    Increased: "인용 증가",
    "Median change": "변화량 중앙값",
    Paper: "논문",
    Before: "이전",
    After: "이후",
    Archive: "기록 보관소",
    "All archived files ↗": "전체 기록 파일 ↗",
    "· The viewer loads the two latest automated months. October covers RSS, T-RO, IJRR and CoRL only. December is the full Atlas baseline. Subsequent monthly snapshots track OpenAlex DOI matches. Missing observations remain absent.":
      "· 가장 최근 자동 수집한 두 달을 불러와. 10월은 RSS, T-RO, IJRR, CoRL만 포함해. 12월은 전체 아틀라스 기준이고 이후에는 OpenAlex의 DOI 일치 기록을 추적해. 누락값은 비워 둬.",
    "October 2026 ↓": "2026년 10월 ↓",
    "December DOI baseline ↓": "12월 DOI 기준 데이터 ↓",
    Rank: "순위",
    "Tied papers": "동순위 논문",
    "Open genealogy": "논문 계보 열기",
    "Find similar venues": "유사 논문 발표처 찾기",
    "Stored citation counts": "저장된 인용 수",
    Observation: "확인일",
    Count: "인용 수",
    "Reported affiliations": "논문에 기재된 소속",
    "Monthly OpenAlex records included": "월별 OpenAlex 기록 포함됨",
    "Include monthly OpenAlex records": "월별 OpenAlex 기록 추가",
    "Loading monthly data…": "월별 데이터 불러오는 중…",
    "Retry monthly lookup": "월별 조회 재시도",
    "Could not load this selection.": "선택한 항목을 불러오지 못했어.",
    "Reset filters": "필터 초기화",
    "The index could not load. Try refreshing with a current browser.":
      "색인을 불러오지 못했어. 최신 브라우저에서 새로고침해 봐.",
    "Open Full Explorer": "전체 논문 검색 열기",
    "Selected topics": "선택한 주제",
    "Joint papers": "두 주제를 함께 다룬 논문",
    "Mapped papers": "지도에 표시된 논문",
    "Search matches · select a paper to explore":
      "검색 결과 · 논문을 눌러 계보 보기",
    "December Atlas additions & RAM issue":
      "12월 새로 추가한 논문과 RAM 최신호",
    "Rising papers": "인용 증가 논문",
    "References → this paper": "참고문헌 → 선택한 논문",
    "This paper → citing works": "선택한 논문 → 인용 논문",
    "Citing works": "인용 논문",
    References: "참고문헌",
    Methods: "분석 방법",
    "Papers in snapshot": "집계 논문",
    "ICRA proceedings records": "ICRA 논문집 수록 기록",
    "Citation share": "인용 비중",
    "Share held by above-threshold papers": "기준 초과 논문의 인용 비중",
    "● Static snapshot": "● 고정 시점 자료",
    "High-citation group: >": "고인용 집단 >",
    citations: "회",
    "Download filtered CSV ↓": "검색 결과 CSV 다운로드 ↓",
    "All topics": "전체 주제",
    "All citation groups": "전체 인용 집단",
    "Above threshold": "기준 초과",
    "At or below threshold": "기준 이하",
    "Citations: high → low": "인용 수 내림차순",
    "Citations: low → high": "인용 수 오름차순",
    "Title: A → Z": "제목순",
    "Paper / Authors": "논문 / 저자",
    Topics: "주제",
    "← Previous": "← 이전",
    "Next →": "다음 →",
    "Download source rows (JSON) ↓": "원자료 다운로드 (JSON) ↓",
    "Copy link": "링크 복사",
    "Built for open research exploration · Unofficial analysis":
      "공개 연구 탐색용 · 비공식 분석",
    "First-six-month window · Interim snapshot": "첫 6개월 중간 집계",
    "Search title or author": "제목 또는 저자 검색",
    "Methods & coverage · RoboPaper Atlas":
      "분석 방법과 수록 범위 · RoboPaper Atlas",
    "← Research Insights": "← 연구 인사이트",
    "Methods & coverage": "분석 방법과 수록 범위",
    "One paper per Atlas row": "한 행에 논문 한 편",
    "The 22 December 2026 edition contains 114,892 records across 20 venues. The existing Explorer determines the primary venue, year and deduplication. Some records have provisional online publication years. Coverage varies over time. A missing paper or affiliation can reflect indexing delays. The journal watch is a separate discovery feed.":
      "2026년 12월 22일판은 학회와 저널 20곳의 논문 114,892편을 담았어. 대표 발표처와 연도, 중복 여부는 기존 검색 화면의 기준을 따라. 온라인 출판 연도는 잠정값일 수 있고 시기별 수록률이 달라. 색인 지연으로 누락된 논문이나 소속도 있어. 신규 저널 자료는 별도로 수집해.",
    "Title matching": "제목 검색 방법",
    "Named topics expand to the terms below. Enter a custom phrase or separate alternatives with |. Matching ignores case and normalizes hyphens. Short terms of up to four characters require a whole token. Other phrases use substring matching. Topic counts overlap. Each share uses all papers in the selected venue and year. A blank year has no denominator. First appearance means the earliest match within the selected years.":
      "주제별 검색어는 아래와 같아. 직접 입력할 때는 세로줄(｜의 반각 문자)로 유사어를 구분해. 대소문자와 하이픈 차이를 무시하고 네 글자 이하의 검색어는 단어 전체가 일치해야 해. 나머지는 부분 일치도 허용해. 주제는 중복 집계하며 비중의 분모는 해당 연도와 발표처의 전체 논문 수야. 빈 연도에는 분모가 없어. 최초 등장은 선택한 기간 안에서 처음 일치한 연도야.",
    "Topic definitions": "주제별 검색어",
    "Ranks, impact and time": "순위와 인용 영향력의 변화",
    "Counts come from OpenAlex, Semantic Scholar and Crossref. A total of 113,353 were checked on 22 December, 695 retain earlier values, and 844 are unknown. A zero is counted and unknowns are excluded. Index coverage can differ substantially.":
      "OpenAlex, Semantic Scholar, Crossref의 인용 수를 사용해. 12월 22일 확인한 113,353건, 이전 값 695건, 미확인 844건으로 구성돼. 0은 포함하고 미확인 값은 제외해. 색인별 수록 범위가 달라.",
    "For N measured papers with the same primary venue and year, H higher counts and T tied counts give rank H + 1 and percentile 100 × (N − H − T/2) / N. A single-paper cohort has percentile 50. Filters never rebase the ranks. Top 1% share uses the highest ceil(N/100) counts in the selection. The early-impact view requires publication since 2024 and percentile ≥ 90.":
      "같은 발표처와 연도에서 인용 수가 확인된 논문 N편 중 인용 수가 더 높은 논문이 H편, 같은 논문이 T편이면 순위는 H + 1, 백분위는 100 × (N − H − T/2) / N이야. 한 편뿐이면 50이야. 필터를 바꿔도 순위는 고정돼. 상위 1% 비중은 선택 범위에서 인용 수가 가장 높은 ceil(N/100)편으로 계산해. 초기 영향력은 2024년 이후 백분위 90 이상이야.",
    "Annual histories come from a purposive OpenAlex sample of venue-year leaders, highly cited papers, selected author records, RAM papers and a seeded subsample of 2016–2021 papers with 30–100 Atlas citations. The optional monthly records add matched OpenAlex histories, institution labels and references when available. Evergreen requires publication by 2016 and citations in each year from 2017 through 2026. Delayed recognition uses 2016–2021 publications with at most five citations in their first three calendar years and at least 30 thereafter. Missing years in a returned series contribute zero. Annual histories have a limited lookback. This sample cannot estimate population rates.":
      "연간 이력은 발표처·연도별 상위 논문, 고인용 논문, 일부 저자와 RAM 논문, 2016~2021년 출판된 인용 수 30~100회 논문 중 고정 시드로 뽑은 표본을 OpenAlex에서 수집했어. 월별 데이터를 추가하면 확인 가능한 이력, 기관, 참고문헌이 포함돼. 꾸준한 인용은 2016년까지 출판되고 2017~2026년 매년 인용된 경우야. 뒤늦은 주목은 2016~2021년에 출판되고 첫 3개 연도 합계가 5회 이하면서 그 뒤 30회 이상 인용된 경우야. 반환된 시계열에서 빠진 연도는 0으로 처리해. 과거 조회 범위에 한계가 있고 모집단 비율은 추정할 수 없어.",
    "Snapshot velocity is the difference in cumulative counts from the same provider divided by elapsed calendar days and multiplied by 30. The October 2026 archive is partial. Monthly updates collect alternating DOI subsets on the 2nd and 5th UTC. The displayed monthly date is the last successful collection day. Negative changes can result from metadata corrections. These observations leave the main Atlas unchanged.":
      "같은 제공처의 누적 인용 수 차이를 경과 일수로 나누고 30을 곱해 증가 속도를 계산해. 2026년 10월은 일부 자료만 있어. 매월 UTC 기준 2일과 5일에 서로 다른 DOI 묶음을 수집하고 마지막 성공일을 표시해. 메타데이터 정정으로 수치가 줄어들 수 있어. 월별 기록은 본 데이터와 분리돼.",
    "People and venues": "연구자와 학회·저널",
    "Profiles group exact displayed names. Where available, ORCID and OpenAlex filters show records with a matching reported name and identifier. The ID subset can omit genuine works. Use the co-author selector to inspect possible namesakes. First-listed authorship does not establish research leadership. Candidate collaborators have no co-authored paper under the selected name and share at least two of the profile’s 14 most frequent title terms in a paper. The score sums shared-term counts and divides by the square root of the candidate’s publication count plus four.":
      "이름 표기가 같으면 한 프로필로 묶어. ORCID와 OpenAlex 필터는 보고된 이름과 ID가 모두 일치하는 기록만 남겨 일부 논문이 빠질 수 있어. 공저자 필터로 동명이인을 구분해 봐. 첫 저자가 곧 연구 책임자라는 뜻은 아니야. 협업 후보는 공저 이력이 없고 대상 연구자의 제목 빈출어 14개 중 2개 이상을 한 논문에서 공유하는 연구자야. 공통 단어 수의 합을 후보의 논문 수에 4를 더한 값의 제곱근으로 나눠 점수를 계산해.",
    "Venue overlap uses the intersection of author-name sets divided by their union. First appearances describe publication history. Submission matching compares your input with indexed titles using cosine similarity on binary word sets, omitting common words. It does not estimate acceptance probability. Draft text stays in the local URL fragment. Avoid sharing a link that contains a confidential draft.":
      "저자 중복도는 교집합 크기를 합집합 크기로 나눈 값이야. 최초 등장은 발표 이력을 뜻해. 투고처 탐색은 흔한 단어를 뺀 이진 단어 벡터의 코사인 유사도로 입력문과 수록 제목을 비교해. 채택 확률은 추정하지 않아. 초안은 브라우저 주소의 # 뒤에 저장되므로 비공개 초안이 들어 있는 링크를 공유하지 않도록 주의해.",
    "Intersections and geography": "주제 교차와 지역 분포",
    "Expected joint frequency equals matches A × matches B / papers in scope. Differences are descriptive and do not measure feasibility, novelty or statistical significance.":
      "기대 편수는 A 일치 편수 × B 일치 편수 ÷ 분석 대상 논문 수야. 차이만으로 실현 가능성, 신규성, 통계적 유의성을 판단할 수 없어.",
    "Geography uses a partial set of author affiliations from Crossref journal deposits and OpenAlex institution records. Recent journals are overrepresented. Countries use institution country codes or explicit country names in affiliation text. Institutional names use reported labels or matched text segments and can split or merge organizations. Industry labels are keyword estimates. Every distinct affiliation receives full credit once per paper. International pairs count a joint paper once. The map uses":
      "Crossref 저널과 OpenAlex의 소속 정보 일부를 사용해 최신 저널 비중이 높아. 기관 국가 코드나 소속에 명시된 국가명을 쓰고, 기관명은 보고된 이름이나 추출한 문구를 써서 같은 기관이 나뉘거나 합쳐질 수 있어. 산업계는 키워드로 추정해. 논문마다 각 소속과 국가 쌍을 한 번씩 집계해. 지도는",
    "1:110m boundaries. Some small territories appear only in tables.":
      "의 1:110m 경계를 사용해. 작은 지역 중 일부는 표에만 표시돼.",
    "Paper genealogy": "논문 계보",
    "Stored links join OpenAlex referenced work IDs to known Atlas IDs. Incoming links cover only sampled source papers. A missing edge is inconclusive. Live lookups query":
      "OpenAlex의 참고문헌 ID와 아틀라스 ID를 연결했어. 들어오는 인용은 표본에 한정돼. 선이 없다고 관계가 없다고 단정할 수 없어. 선택한 DOI로",
    or: "또는",
    "for the selected DOI and may be rate limited. Citation intents are provider annotations. Confirm the scientific relationship in the original papers.":
      "에 실시간 조회할 때 요청 제한이 걸릴 수 있어. 인용 의도는 제공처의 분류이므로 실제 관계는 원문에서 확인해.",
    "Journal watch and saved searches": "저널 소식과 저장한 검색어",
    "The weekly": "주간",
    "RSS feed": "RSS 피드",
    "uses the past 40 days of first deposits across twelve journal ISSNs from":
      "는 저널 ISSN 12개에 대해 지난 40일 동안 처음 등록된 기록을 가져와. 출처는",
    ". Entries can precede final publication. Some notices may remain. The device watch list saves up to 25 phrases in browser storage. Select one to rerun the filter. RSS is the shared feed. No emails or notifications are sent by the site.":
      "야. 정식 출판 전 자료와 일부 공지도 포함될 수 있어. 브라우저에 최대 25개 검색어를 저장하고 눌러 다시 검색할 수 있어. RSS는 공통 피드이고 사이트는 이메일이나 알림을 보내지 않아.",
    "Return to Insights": "인사이트로 돌아가기",
    "Observation files": "관측 데이터 파일",
    "Co-author Network — methods · RoboPaper Atlas":
      "공저자 네트워크 분석 방법 · RoboPaper Atlas",
    "← Back to the co-author network": "← 공저자 네트워크로",
    "How the co-author network works": "공저자 네트워크 분석 방법",
    "Two analyses share the same graph:":
      "같은 그래프를 두 가지 관점에서 분석해.",
    "Top 100 hubs": "상위 연구자 100명",
    "ranks individuals,": "은 개인의 연결 수로 순위를 정하고,",
    Communities: "연구 집단",
    "discovers groups. They answer different questions.":
      "은 협업이 밀집된 그룹을 찾아.",
    "The underlying graph": "그래프 구성",
    "how many papers they co-authored together": "두 사람이 함께 쓴 논문 수야",
    "Two thresholds prune the graph before visualisation:":
      "시각화 전에 두 기준을 적용해.",
    "— each author must have ≥ 3 papers in the dataset.":
      "— 논문이 3편 이상인 저자만 포함해.",
    "— each edge must represent ≥ 2 co-authored papers. Retains repeated collaborations.":
      "— 공동 논문이 2편 이상인 반복 협업만 남겨.",
    "Result:": "집계 결과",
    "33,469 authors": "저자 33,469명",
    "connected by": "과",
    "97,183 edges": "공저 관계 97,183쌍",
    "in the exported dataset, rebuilt on 2026-12-22 from 114,881 Atlas papers, including DOI-less CoRL and accepted-programme records. The":
      "이 포함돼. 2026년 12월 22일 DOI가 없는 CoRL 및 채택 프로그램 기록을 포함한 논문 114,881편으로 다시 구축했어. 화면의",
    "slider on the viewer further filters edges at render time (default = 5, i.e. only show pairs who co-wrote 5+ papers).":
      "를 바꾸면 표시되는 연결을 추가로 제한해. 기본값은 5편이야.",
    "Top 100 hubs — who is the most connected?": "공저자가 많은 연구자 100명",
    "Definition:": "집계 기준은",
    "authors with the most distinct co-authors visible in the current view.":
      "현재 화면에서 연결된 서로 다른 공저자 수야.",
    "(= number of co-authors in the currently-visible subgraph)":
      "(현재 화면에서 보이는 공저자 수)",
    "tie-break =": "동점 기준 =",
    "weighted degree": "가중 연결 차수",
    "(= Σ edge weights = total collaborations)":
      "(선의 가중치 합계인 총 협업 수)",
    "The ranking is": "순위는",
    "recomputed whenever the edge threshold changes":
      "최소 공동 논문 수가 바뀔 때마다 다시 계산해.",
    "— a researcher may be a top-5 hub at threshold 2 (lots of weak collaborations) but drop out at threshold 10 (only a handful of deeply repeated co-authors).":
      "2편 이상을 기준으로 상위 5위여도 10편 이상으로 좁히면 순위에서 빠질 수 있어.",
    "Hubs measure": "이 순위는",
    "individual reach": "개인의 협업 범위를 측정해",
    ". A hub can bridge two unrelated research communities (e.g. someone who writes occasionally with both an aerial lab and a SLAM lab); that bridging role is not captured by community detection, which must ultimately assign them to one side.":
      ". 예를 들어 비행 로봇과 SLAM 연구팀 모두와 협업하는 사람은 두 집단을 연결해. 한 사람을 한 집단에만 배정하는 분석에서는 이 역할을 파악하기 어려워.",
    "Communities — who are the research neighbourhoods?":
      "어떤 연구 집단이 있을까?",
    "Step 1 — Detect the mainland with Leiden":
      "1단계 · Leiden으로 중심 집단 찾기",
    "We extract the": "먼저",
    "giant component at edge weight ≥ 5":
      "공동 논문 5편 이상인 그래프의 최대 연결 성분",
    "(9,012 authors connected by 14,923 strong-tie edges) and run the":
      "을 추출해. 저자 9,012명과 연결 14,923개에",
    "on it. Leiden is the modern successor to": "을 적용해. 이 방법은",
    ": it optimises": "을 발전시켜",
    modularity: "모듈성",
    communities: "집단",
    "[ (edges inside) − (expected edges under random rewiring) ]":
      "[내부 연결 수 − 무작위로 연결했을 때의 기대 연결 수]",
    "and repairs Louvain's bug where a community can end up internally disconnected. The 2026-12-22 run found 80 mainland communities with modularity Q = 0.9239.":
      "을 최적화하고 집단 내부가 끊길 수 있는 문제를 개선해. 2026년 12월 22일 분석에서 중심 집단 80개, 모듈성 Q = 0.9239를 얻었어.",
    "Step 2 — Label propagation to absorb the fringe": "2단계 · 레이블 전파",
    "The mainland Leiden run labels 9,012 authors. Each unlabelled author then joins the community with the largest sum of collaboration weights among labelled neighbours. This step assigned another 21,710 authors.":
      "Leiden으로 저자 9,012명의 집단을 정한 뒤, 미분류 저자는 이미 분류된 이웃과의 협업 가중치 합이 가장 높은 집단에 넣었어. 이 단계에서 21,710명을 추가로 분류했어.",
    "Step 3 — Islands and the misc bucket": "3단계 · 분리된 성분과 기타 그룹",
    "The few thousand authors who are still unlabelled live on": "남은 저자는",
    islands: "독립 연결 성분",
    "— connected subgraphs with no weight-2+ path to the mainland (niche labs who never collaborate outward):":
      "에 속해. 공동 논문 2편 이상의 선으로 중심 성분에 도달할 수 없는 그룹이야.",
    "Component size ≥ 10": "10명 이상",
    "→ gets its own community id (11 such islands).":
      "→ 별도 집단으로 분류해. 총 11개야.",
    "Component size < 10": "10명 미만",
    "→ merged into a single": "→ 하나의",
    Misc: "기타",
    "community (2,618 authors, rendered in grey).":
      "그룹으로 합쳐. 2,618명이며 회색으로 표시해.",
    "Final:": "최종 결과",
    "80 mainland + 11 islands + 1 misc = 92 communities":
      "중심 80개 + 독립 11개 + 기타 1개 = 92개 집단",
    ". Every visible node has a community.": ". 모든 노드는 한 집단에 속해.",
    "Step 4 — Topic labels (TF-IDF on paper titles)":
      "4단계 · 논문 제목의 TF-IDF로 주제 추출",
    "For each community we concatenate every paper title authored by a member into one document. 92 documents are fed to":
      "집단마다 구성원들의 논문 제목을 한 문서로 합쳐 총 92개 문서를 만들고",
    "scikit-learn's TF-IDF vectorizer": "scikit-learn TF-IDF 벡터화 도구",
    ", which scores each word by": "로 단어별 점수를 구해.",
    "The top 10 words by TF-IDF become the community's label — so we get":
      "TF-IDF 상위 10개 단어를 주제로 표시해. ETH의 예를 보면",
    "for ETH instead of generic words like": "같은 표현이",
    ". Preprocessing: lower-case, strip a hand-picked robotics stopword list (robot, system, control, learning…), and require tokens to be ≥ 3 letters.":
      "보다 두드러져. 소문자로 변환하고 로봇 분야에서 흔한 단어를 제거한 뒤 세 글자 이상만 사용해.",
    "Step 5 — Hub authors per community": "5단계 · 집단별 주요 저자",
    "Within each community we rank members by their": "각 집단 안에서",
    "weighted degree in the full (weight ≥ 2) graph":
      "공동 논문 2편 이상인 전체 그래프의 가중 연결 차수",
    'and keep the top 5. The tooltip shows the first 3. This picks "the professor with the most collaboration mass inside their community".':
      "를 기준으로 상위 5명을 골라. 툴팁에는 협업량이 많은 순으로 3명이 보여.",
    "When to use which": "분석 선택 기준",
    Unit: "단위",
    individual: "개인",
    group: "집단",
    Metric: "지표",
    "degree (co-author count)": "연결 차수(공저자 수)",
    "Leiden modularity + TF-IDF": "Leiden 모듈성 + TF-IDF",
    Question: "질문",
    '"Who is the most connected researcher?"':
      "누구의 협업 범위가 가장 넓을까?",
    '"Which research neighbourhoods exist?"': "어떤 연구 집단이 있을까?",
    Overlap: "중복",
    "one person can span two groups": "여러 그룹과 연결 가능",
    "partition (each author in exactly one)": "한 사람당 한 집단",
    "Sensitive to edge threshold?": "최소 공동 논문 수의 영향",
    "yes (ranking recomputed)": "순위를 다시 계산해",
    "no (assignment fixed at build time)": "구축 시점에 분류가 고정돼",
    "Findings & discussion": "결과와 해석",
    "Community sizes": "집단 규모",
    "The 91 non-miscellaneous communities cover 30,851 authors. Leiden modularity on the strong-tie mainland was 0.9239.":
      "기타를 뺀 91개 집단에 저자 30,851명이 포함돼. 강한 연결 중심부의 모듈성은 0.9239야.",
    "Authors per community": "집단별 저자 수",
    "Distances between authors": "저자 간 거리",
    "At the two-paper threshold, the largest connected component contains 30,722 authors and 94,538 edges. We sampled 2,000 pairs of distinct authors uniformly within that component (seed 20261222). The mean unweighted shortest path was 5.73 hops and the median was 6. The result excludes disconnected pairs and depends on the name-matching rules.":
      "공동 논문 2편 이상에서 최대 연결 성분은 저자 30,722명과 연결 94,538개야. 서로 다른 저자 2,000쌍을 균등 추출했어(시드 20261222). 가중치 없는 최단 거리는 평균 5.73단계, 중앙값 6단계야. 서로 단절된 쌍은 제외했고 이름 대조 방식에 따라 결과가 달라질 수 있어.",
    'Why "Show 2nd/3rd degree connections" leaves gaps':
      "3단계까지 표시해도 빈틈이 생기는 이유",
    The: "화면에서",
    "toggle highlights neighbours up to 3 hops from the selected author. But the path-length distribution above shows that only about":
      "를 켜면 선택한 저자에서 3단계 이내의 이웃이 강조돼. 표본에서 이 범위에 든 쌍은 약",
    "of author pairs are within 3 hops — the remaining 89% are 4 hops or more. Inside a community, too, members are often 5–8 hops apart (think PhD student → advisor → co-author → long-time collaborator → …). So when you select an author and their same-community peers don't light up, it's not a bug — it's the small-world structure at work. To actually visually bridge to everyone in the community, the toggle would need to go to roughly 6 hops, at which point almost the entire mainland lights up.":
      "뿐이야. 나머지 89%는 4단계 이상 떨어져 있어. 같은 집단 안에서도 5~8단계가 걸릴 수 있어. 6단계까지 넓히면 중심 성분 대부분이 강조돼 집단을 구분하기 어려워.",
    'The "academic family" analogy': "학술 계보와 연결 관계",
    "A community is best thought of as a": "연구 집단은",
    "research family tree": "연구 계보",
    ": not everyone shares an edge with the patriarch, but everyone is connected via advisor / co-author chains to a few top hubs at the centre. The":
      "와 비슷하게 볼 수 있어. 모두가 직접 연결되지 않아도 지도교수와 공동 연구자를 거쳐 주요 저자와 이어질 수 있어. 툴팁의",
    hubs: "주요 저자",
    "field in the tooltip lists the patriarchs; the rest are second/third/fourth-cousins who inherited the lab's style through their supervisors. This is related to the established concept of":
      "항목에서 중심 연구자를 볼 수 있어.",
    "academic genealogy": "학술 계보",
    ", which traces explicit advisor-advisee links — our network recovers a noisier version of the same structure from pure publication co-authorship.":
      "는 지도 관계를 명시적으로 추적해. 이 네트워크는 공저 기록만 사용하므로 실제 지도 관계와 차이가 있어.",
    "Repo & source code": "저장소와 소스 코드",
    "All of the above is implemented in two scripts:":
      "두 스크립트로 분석을 구현했어.",
    "— builds the graph and the HTML viewer.": "— 그래프와 HTML 뷰어를 생성해.",
    "— runs Leiden + label propagation + TF-IDF and writes the":
      "— Leiden, 레이블 전파, TF-IDF를 적용하고",
    "field back into": "필드를 다음 파일에 기록해.",
    "Authors are nodes. An undirected edge joins two authors if they co-published at least one paper across the 20 venues indexed by the atlas. Edge weight =":
      "저자가 노드야. 수록 학회·저널 20곳에서 논문을 함께 쓴 두 저자를 방향 없는 선으로 연결해. 선의 가중치는",
    "A community is a group of authors who collaborate more densely among themselves than with the rest of the network. The atlas discovers 92 of them.":
      "외부보다 내부 협업이 밀집된 그룹을 찾아. 기타를 포함해 총 92개야.",
    "Download source rows (JSON) ↗": "원자료 다운로드 (JSON) ↗",
    "View exact classification rules · 재현 가능한 키워드 규칙":
      "분류에 사용한 키워드 규칙 보기",
    "Counts of papers by citation bin · 고정 구간이며 위 기준값과 독립적이야.":
      "인용 구간별 논문 수 · 고정 구간이며 위 기준값과 독립적이야.",
    "Co-authorship network — RoboPaper Atlas":
      "공저자 네트워크 — RoboPaper Atlas",
    Close: "닫기",
    Abstract: "초록",
    "Not available on OpenAlex": "OpenAlex에 초록이 없어.",
    "No abstracts available for this filter": "조건에 맞는 초록이 없어.",
    "Misc cluster": "기타 집단",
    "keywords:": "핵심어",
    "hubs:": "주요 저자",
    "(many small labs, < 10 each)": "(각 10명 미만인 소규모 집단)",
    "Failed to load": "불러오기 실패",
    "Previous snapshot": "이전 기록",
    Unavailable: "미확인",
    "No stored outgoing references for this paper.":
      "이 논문은 저장된 참고문헌이 없어.",
    "No matching papers.": "조건에 맞는 논문이 없어.",
    "No results.": "결과가 없어.",
    "References unavailable": "참고문헌을 가져오지 못했어.",
    "Citing works unavailable": "인용 논문을 가져오지 못했어.",
    "Return to sample": "표본으로 돌아가기",
    "OpenAlex · first 100 per side.": "OpenAlex · 방향별 최대 100편.",
    "Similar titles": "제목이 비슷한 논문",
    "Semantic Scholar · first 100 per direction. Automated intents may include background, method or result.":
      "Semantic Scholar · 방향별 최대 100편. 인용 의도는 배경, 방법, 결과 등으로 자동 분류해.",
    "View December 2026 issue": "2026년 12월호 보기",
    Field: "항목",
    Value: "값",
    "Co-author Network ↗": "공저자 네트워크 ↗",
  },
  en: {
    "2026년 6월 1–5일": "1–5 June 2026",
    "ICRA 2026 이후 6개월 이내: 인용으로 본 단기 연구 관심도":
      "ICRA 2026 · Early research interest through citations",
    "ICRA 2026 이후 6개월 이내:": "ICRA 2026 · The first six months",
    "인용으로 본 단기 연구 관심도": "Early interest through citations",
    "ICRA 2026 논문 1,875편에서, 어떤 주제가 초기에 더 많은 관심을 받았을까?":
      "Which topics attracted early attention among 1,875 ICRA 2026 papers?",
    "인용을 단기 연구 관심도의 불완전한 대리지표로 삼아 주제별 차이를 살펴봐.":
      "We compare topics using citations as an imperfect proxy for early research interest.",
    "학회: 2026-06-01–05 · 데이터 기준: 2026-10-16 · 학회 종료 후 133일(약 4.4개월)":
      "Conference 1–5 June 2026 · Data as of 16 October 2026 · 133 days after closing (about 4.4 months)",
    "첫 6개월 이내의 중간 스냅샷이며, 6개월 전체 관찰이나 학회 이후 발생한 인용만의 집계는 아니야.":
      "This interim snapshot covers part of the first six months and can include citations received before the conference.",
    "실시간 인용 순위가 아니야": "Live rankings are unavailable.",
    "두 집단의 주제 분포는 다를까?": "How do the two groups differ?",
    "각 집단에서 해당 제목 키워드가 나타나는 비율. 주제는 중복될 수 있어. 막대를 누르면 해당 논문을 볼 수 있어.":
      "Bars show the share of titles matching each topic. Topics may overlap. Select a bar to see the papers.",
    "Enrichment = 상위 집단의 주제 비율 ÷ 나머지 집단의 주제 비율. 인용 확률이나 인과효과가 아니야.":
      "Enrichment divides topic share above the threshold by its share in the other group. It measures neither probability nor causation.",
    "주제의 쏠림은 뚜렷해": "Some topics stand out",
    "기준 10회에서 휴머노이드·전신 제어와 인간 데이터 활용 계열의 비중이 상위 집단에서 특히 높아. VLA·언어모델과 생성 정책 계열도 더 자주 나타나.":
      "At a threshold of ten citations, humanoids, whole-body control and human data are especially prominent in the higher group. VLA, language models and generative policies also appear more often.",
    "같은 주제에도 큰 차이가 있어": "Results vary within topics",
    "인기 키워드는 충분조건이 아니야. 재사용 가능한 데이터 수집 도구·정책·학습 방법이 후속 연구의 출발점이 된다는 해석은 가능하지만, 실제 인용 이유는 따로 조사해야 해.":
      "Keywords alone explain little. Reusable tools, policies and learning methods may support later work. The reasons for individual citations require further study.",
    "단기 관심도와 장기 가치는 달라": "Long-term value takes time",
    "공개 시점, 연구 커뮤니티 규모, 코드 공개와 노출 정도가 영향을 줄 수 있어. 같은 학회 연도여도 인용을 누적한 기간은 같지 않을 수 있어.":
      "Release dates, community size, code availability and exposure can all affect citations. Even papers in the same year may have had different time to accumulate citations.",
    "인용은 얼마나 집중되어 있을까?": "How concentrated are citations?",
    "Counts of papers by citation bin · 고정 구간이며 위 기준값과 독립적이야.":
      "Counts of papers by citation bin · Fixed bins are independent of the threshold.",
    "숫자 뒤의 논문들": "Explore the papers",
    "결과를 읽는 방법": "How to interpret these results",
    "데이터 출처와 시간 기준": "Sources and dates",
    "ICRA 2026 공식 개최일은": "ICRA 2026 took place on",
    "이야. 이 페이지의 “6개월 이내”는 학회 이후 첫 6개월 구간을 뜻하고, 현재 자료는 10월 16일까지의 중간 스냅샷이야. 달력 기준 6개월 시점은 12월 5일이며 그 시점의 데이터는 아직 포함하지 않아.":
      ". The first six months end on 5 December. The snapshot stops at 16 October.",
    "사용자가 제공한 RoboPaper Atlas의 ICRA 2026 목록 전체 1,875편을 사용했어. 원본은 Crossref publisher snapshot (2026-10-16)에서 1,882개 기록 중 표지·색인·논평 7개를 제외했다고 명시해. 저널 논문의 ICRA 발표는 저널 항목에 유지되므로 이 분석은 ICRA 발표 전체를 의미하지 않아.":
      "This analysis uses all 1,875 ICRA 2026 records in RoboPaper Atlas. Seven covers, indexes and commentaries were excluded from the 1,882 Crossref records on 16 October. Journal presentations remain with their journals, so the list covers only part of the conference programme.",
    "인용은 원본에 기록된 Semantic Scholar 값이며 수집일은 논문마다 다를 수 있어. 학회 배정·인용 값을 외부 원문과 별도로 대조하지 않았어. 원본에 초록 보유 현황이 표시되어 있지만 첨부 목록에는 초록 본문이 없어 제목으로만 분류했어.":
      "Semantic Scholar counts come from the source dataset and may have different collection dates. Conference assignments and counts were not independently verified. Abstract availability was flagged but abstract text was absent, so classification uses titles only.",
    "무엇을 말할 수 있나?": "What can we infer?",
    "이 스냅샷에서 제목 키워드와 높은 인용 사이의 연관성을 볼 수 있어. 최초 공개일, 자기 인용, 인용 문맥, 기관 효과, 코드 사용량은 통제하지 않았어. 인용 수는 최초 공개 이후의 누적값으로, 학회 이전 인용도 포함될 수 있어. 논문별로 공개 후 6개월 인용을 맞춘 분석이 아니야. 인용이 곧 관심도 자체를 뜻하지는 않으며, 후속 연구에 드러난 관심의 한 측면으로 해석해. 0은 이 스냅샷에 기록된 값이지 모든 인용 데이터베이스에서의 0을 보장하지 않아.":
      "Title keywords can be associated with higher citation counts. The analysis does not control for release dates, self-citation, context, affiliation or code use. Cumulative counts can include earlier citations and do not cover a uniform six months per paper. A recorded zero applies only to this snapshot.",
    "키워드가 없다고 그 주제가 아닌 것은 아니야. 예를 들어 VGGT-Long은 기하·재구성과 관련되지만 SLAM 키워드 그룹에서는 빠져. Dataset·benchmark 집계 역시 평가 도구 전체를 포괄하지 않아. 제목 링크는 논문 식별자를 추정하지 않고 Google Scholar 검색으로 연결해.":
      "Topics can be missed. For example, VGGT-Long addresses geometry and reconstruction but misses the SLAM keywords. Dataset and benchmark terms cover only some evaluation tools. Title links run a Google Scholar search.",
    "View exact classification rules · 재현 가능한 키워드 규칙":
      "View exact classification rules",
    "탐색적 기술통계 · 비배타적 제목 키워드 분류 · 인과 추론 및 논문 품질 순위가 아님 · 인사이트 문장은 기본 기준 >10회에 대한 해석":
      "Exploratory statistics · Overlapping title keywords · No causal or quality ranking · Interpretation uses the default threshold above 10 citations",
    "제목 또는 저자 검색…": "Search title or author…",
    "데이터를 불러오지 못했어. 새로고침해서 다시 시도해 줘.":
      "The data could not load. Refresh to try again.",
  },
};
