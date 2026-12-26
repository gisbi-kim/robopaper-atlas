# RoboPaper Atlas

**40여 년치 로봇공학 논문(ICRA · IROS · RA-L · T-RO · RSS · IJRR · Sci-Rob · SoRo · T-Mech · T-FR · RA-P · T-ASE · RAM · CoRL · iSpaRo · SSRR · HRI · ISMAR · Autonomous Robots · Robotics and Autonomous Systems)을 한 곳에 모은 인터랙티브 아틀라스.**
DBLP + Crossref + OpenAlex + Semantic Scholar로 114,000+ 편의 제목·저자·초록·인용수·키워드를 긁어와서
중복 제거하고, 바로 탐색·정렬·필터할 수 있는 웹 페이지와 엑셀로 정리합니다.

🔗 **Live demo**: https://gisbi-kim.github.io/robopaper-atlas/

## 수집 범위

| Venue | Source | 시작 연도 | 편수 (dedup 후) |
|---|---|---:|---:|
| ICRA | DBLP + Crossref proceedings | 1984 | 32,487 |
| IROS | DBLP + 2026 programme | 1988 | 28,528 |
| RA-L | DBLP `journals/ral` | 2016 | 11,601 |
| T-Mech | OpenAlex ISSN `1083-4435` | 1996 | 6,588 |
| T-RO | DBLP `journals/trob` | 2004 | 3,643 |
| IJRR | DBLP `journals/ijrr` | 1982 | 2,843 |
| RSS | DBLP `conf/rss` | 2005 | 1,682 |
| Sci-Rob | DBLP `journals/scirobotics` | 2016 | 973 |
| SoRo | OpenAlex ISSN `2169-5172` | 2014 | 854 |
| T-FR | OpenAlex ISSN `2997-1101` | 2024 | 132 |
| RA-P | OpenAlex ISSN `2995-4304` | 2025 | 50 |
| T-ASE | OpenAlex ISSN `1545-5955` | 2004 | 6,537 |
| RAM | DBLP `journals/ram` | 1994 | 1,761 |
| CoRL | DBLP + PMLR + official 2026 programme | 2017 | 1,944 |
| iSpaRo | Crossref IEEE proceedings | 2024 | 262 |
| [HRI](explorer.html?v=hri) | DBLP + Crossref + OpenAlex | 2006 | 4,312 |
| [ISMAR](https://gisbi-kim.github.io/robopaper-atlas/explorer.html?v=ismar) | DBLP + Crossref + ISMAR 프로그램 + OpenAlex | 2002 | 3,615 |
| SSRR | Crossref + supplied 2026 programme | 2004 | 939 |
| Autonomous Robots | Springer 논문 목록 + Crossref ISSN `0929-5593` | 1994 | 1,611 |
| Robotics and Autonomous Systems | Elsevier / Crossref ISSN `0921-8890` | 1988 | 4,530 |
| **합계** | | 1984 ~ 2026 | **114,892** |

DOI + (정규화 제목, 연도) 기반으로 저널↔학회 교차 게재를 병합 (예: RA-L 논문이 ICRA에서 발표된 경우 1개 엔트리).

### 저널 업데이트 (2026-12-22)

[추가된 286편](https://gisbi-kim.github.io/robopaper-atlas/explorer.html?q=journal+2026-12-22)에는 Science Robotics 11권 121호 2편과 Crossref에 2026년으로 등록된 권·호 미배정 논문 284편이 포함됩니다. 선공개 논문은 Online first로 표시했습니다. 추후 정식 권·호 배정 시 DOI 기준으로 연도와 서지를 갱신해야 합니다. 웹 탐색기, 연도별 집계, 통합 Excel과 20개 개별 파일에 반영했습니다. 공저 네트워크에서는 저널 표제와 발행 안내 11건을 제외했습니다.

### ISMAR 수록 기준 (2026-12-20)

[Full Explorer에서 ISMAR 보기](https://gisbi-kim.github.io/robopaper-atlas/explorer.html?v=ismar) · [연도별 집계](by_year.html) · [서지 데이터](pipeline/publisher_raw/ismar.json)

[ISMAR](https://www.ismar.net/)가 시작된 2002년부터 2026년까지 본 논문집 1,660건, Adjunct 1,461건, AMH 83건, MASHD 15건, TVCG 저널 트랙 396건을 수록했습니다. [DBLP](https://dblp.org/db/conf/ismar/)와 Crossref에서 DOI를 확인한 자료로, 포스터와 데모 초록도 포함합니다. 전신 학회, 별도 2015년 워크숍 논문집, 위원회 명단과 인사말은 제외했습니다. 제목과 연도가 같아도 DOI와 페이지가 다른 13쌍은 각각 보존했습니다.

TVCG는 [학회에서 집계한 저널 트랙](https://www.ismar.net/past_symposiums/)에 해당하는 2016–2026년 논문만 포함합니다. [2026년 공식 프로그램](https://www.ieeeismar.net/2026/papers/)에서 본 논문집 78편과 TVCG 120편의 제목·저자를 대조해 DOI와 발표 ID를 연결했습니다. 별도 초청 발표와 2026년 Adjunct는 포함하지 않았습니다.

OpenAlex 인용수 3,614건과 초록 키워드 3,600건을 반영했습니다. 2011년 7건은 같은 논문의 다른 IEEE DOI로 연결되어 원래 DOI와 인용수 출처를 함께 기록했습니다. 2025년 Adjunct의 ShadAR는 OpenAlex에서 CHI 2026 판본과 합쳐져 인용수를 N/A로 표시합니다. 위 집계는 Full Explorer와 연도별 페이지 기준이며 배포된 Excel과 공저자 그래프는 기존 스냅샷입니다.

### HRI 수록 기준 (2026-12-20)

[DBLP HRI](https://dblp.org/db/conf/hri/)의 2006–2026년 논문집 29권에서 DOI가 다른 4,312건을 수록했습니다. 본 논문집 2,497건, Companion 1,660건, Extended Abstracts 155건이며 포스터와 영상 초록도 포함합니다. 별도 CR 2025 워크숍은 제외했습니다. 제목이 같아도 페이지와 DOI가 다른 14쌍은 각각 보존했습니다.

[수집 데이터](pipeline/publisher_raw/hri.json)는 DBLP의 논문 키와 권별 식별자를 포함합니다. 2013년 DOI와 2010년 IEEE 판본은 Crossref 제목과 시작 페이지로 대조했습니다. OpenAlex 인용수 미확인 3건은 N/A로 표시합니다. 위 집계는 Full Explorer 기준이며 기존 배포 Excel 및 공저망은 이전 스냅샷입니다.

## 무엇을 할 수 있나

[홈페이지](index.html)의 ‘둘러보기’ 카드에는 기능별로 [SVG 삽화](aprl/explore/)를 넣었습니다. 삽화의 그래프와 지도는 기능을 설명하기 위한 예시입니다.

### 🔍 [Full Explorer](explorer.html)
114,000+편 전체 탐색기. 한 페이지에서:
- **학회 8곳·저널 12종**을 나눠 보여 줍니다. ‘학회만 보기’와 ‘저널만 보기’는 나머지 검색 조건을 유지합니다. 각 구역의 합계는 필터 A에 맞는 논문을 대표 게재처 기준으로 한 번씩 셉니다. 비교 모드에서는 A와 B에서 그룹별로 전체 선택하거나 해제할 수 있습니다.
- **연도 범위** / **venue** / **최소 인용수** / **제목·저자 검색** 복합 필터
- 모든 컬럼(venue, year, cites 등) **클릭 정렬**
- 페이지당 50 ~ 10,000 선택 가능한 페이지네이션
- 연도별 논문 수를 누적 막대와 학회·저널별 선 그래프로 비교
- **학회·저널 비교** 차트 7개를 화면 너비에 따라 한 줄에 1~4개씩 표시. 축과 필터에서 AuRo는 Autonomous Robots, RAS는 Robotics and Autonomous Systems를 뜻하며, 막대에 마우스를 올리면 전체 이름과 수치를 확인할 수 있습니다.
- 필터 결과의 **h-index / i10 / 인용수 히스토그램** (저자 검색 + 연도 범위로 개인 scientometrics)
- 필터 결과 초록에서 추출한 **word cloud** (저자나 연도 구간의 주제 키워드 확인)
- 제목에 마우스 hover → **초록 미리보기 툴팁** (OpenAlex on-demand fetch)
- 제목 클릭 → DOI 링크 새 탭으로 열기

#### 탐색기 첫 로딩과 갱신

기본 화면은 전체 집계, 인용수 상위 500편과 초록 키워드 상위 50개를 먼저 표시합니다. 전체 제목·저자 색인은 동시에 내려받습니다. 그동안 입력한 필터와 공유 링크는 색인이 준비되면 전체 논문에 적용합니다. 필터별 단어 구름에 필요한 별도 색인은 처음 필요할 때 한 번만 받습니다. 검색은 브라우저에서 처리하며, 초록 미리보기는 기존처럼 DOI로 OpenAlex에 요청할 수 있습니다.

[탐색기](explorer.html)의 `explorer-sources`에 있는 원본 스크립트와 보정 파일을 갱신한 뒤 저장소 루트에서 실행합니다. 행 번호로 인용수를 연결하므로 **원본 순서를 유지**하세요. 새 학회나 저널을 추가할 때는 `venueGroups`에도 해당 이름과 시작 연도를 한 번만 등록합니다. [빌드 스크립트](pipeline/pack_explorer.mjs)는 보정을 적용한 뒤 모든 논문의 필드, 출처와 기본 순위를 복원해 검증합니다.

```bash
node pipeline/pack_explorer.mjs
node pipeline/pack_explorer.mjs --check
```

Node.js 24에서 검증했습니다. `explorer.html`과 [압축 데이터](explorer_data/fast/)의 새 파일을 함께 배포합니다. 로컬 파일로 직접 열거나 브라우저에서 gzip 스트림을 지원하지 않으면 원본 스크립트를 순서대로 읽어 초기 로딩이 더 걸립니다.

### 📈 [Papers by Year](by_year.html)
연도별 venue별 편수 추이. Stacked / Grouped / Line 세 가지 뷰로 토글.

### 🕸️ [Co-author Network](coauthor_network.html)
저자 33,469명, 공저 관계 97,183쌍, 커뮤니티 92개 인터랙티브 그래프.

### 🌐 [Conference Location Globe](https://gisbi-kim.github.io/icra-iros-globe/src/icra_iros_globe.html)
ICRA / IROS 개최지를 3D 지구본에 시각화 (별도 프로젝트).

### 📊 [Dataset download](robopaper_atlas_all.xlsx)
**XLSX** — 5 시트: `summary` / `by_year_pivot` / `by_year_detail` / `top_cited_100` / `papers`

> 2026-12-22 기준 전체 114,892건 중 113,353건의 인용수를 갱신했습니다. OpenAlex 99,224건, Semantic Scholar 6,879건, Crossref 7,250건입니다. 695건은 기존 값을 유지했고 844건은 미확인입니다. 출처별 색인 범위가 달라 이전 집계보다 수치가 낮아질 수 있습니다. Excel papers 시트에서 출처, 확인일, 이전 값을 확인할 수 있습니다.

**Word book**: [`word_book.csv`](word_book.csv) (0.3 MB) · [`word_book.json`](word_book.json) (24 MB)
초록에서 stop word 제외 후 추출한 단어장. CSV는 `word,total_count,num_papers`. JSON은 vocab + per-paper 상위 50 단어 인덱스 — word cloud용.

2026-09-08 갱신: 16개 venue의 2025·2026년 자료를 재확인했습니다. DBLP 접근 제한으로 최신 저널은 OpenAlex, RSS는 공식 proceedings로 보완했습니다. 상세 내역은 [갱신 보고서](REFRESH_REPORT_2026-09-08.md)를 참조하세요.

## 데이터 기준일

탐색기와 xlsx `summary`의 **"Data updated YYYY-MM-DD"**는 데이터 재생성일입니다. Semantic Scholar 인용수 조회 시점은 논문마다 다릅니다. 신규 논문 보강만 실행한 경우 기존 인용수는 캐시를 유지하며, 데이터 재생성일이 전체 인용수 갱신일을 뜻하지 않습니다.

## 업데이트 (재조사)

최신 인용수로 갱신하거나 새 연도 논문을 추가하고 싶으면 **[REFRESH.md](REFRESH.md)** 의 한 줄 프롬프트를 Claude에게 주세요. 다음 3 단계를 순서대로 진행합니다:

1. [`REFRESH_step1_데이터업데이트.md`](REFRESH_step1_데이터업데이트.md) — DBLP 새 연도 + Semantic Scholar 인용수 + xlsx/HTML 재생성
2. [`REFRESH_step2_공저자네트워크.md`](REFRESH_step2_공저자네트워크.md) — 공저자 그래프 + Leiden 커뮤니티 재계산
3. [`REFRESH_step3_랜딩페이지.md`](REFRESH_step3_랜딩페이지.md) — `index.html`·`README.md` 수기 통계 동기화

수동으로 돌리려면:
```bash
python refresh_recent.py 2019     # 2019~현재 DOI를 checkpoint에서 제거
python step2_openalex.py          # 제거된 DOI만 재조회
python step3_excel.py             # xlsx 재생성
cd .. && python pipeline/_split_by_venue.py && cd pipeline  # venue별 xlsx
node pack_explorer.mjs            # 배포용 탐색기 원본과 보정 파일 갱신 후 실행
python _make_by_year_html.py      # by_year.html
python _make_coauthor_network.py  # coauthor_network.html
```

## 파이프라인 (처음부터 빌드)

### 필요 패키지
```bash
pip install requests pandas openpyxl
```

### Step 1. DBLP 메타데이터 수집 (30분~1시간)
```bash
python step1_dblp.py                    # core 6 venues
python step1_dblp.py --include-optional # + Science Robotics
python step1c_crossref_conferences.py --only isparo
```
- `step1_dblp.py`의 `CORE_VENUES` / `OPTIONAL_VENUES` 에서 venue/연도 범위 설정
- `dblp_raw/{venue}_{year}.json` 에 연도별 캐시 저장 — 중단해도 이어서
- 출력: `all_dblp.json`

### Step 1b. DBLP 미색인 저널을 OpenAlex에서 직접 수집 (10~20분)
```bash
python step1_extra_openalex.py
```
- DBLP에 없는 Soft Robotics / IEEE TMech 을 OpenAlex ISSN 필터로 연도별 수집
- `openalex_raw/{venue}_{year}.json` 캐시 + `all_dblp.json` 에 머지

### Step 1c. Crossref 기반 학회 proceedings 수집
```bash
python step1c_crossref_conferences.py --only isparo
```
- DBLP stream/ISSN source가 안정적이지 않은 IEEE proceedings 학회(iSpaRo 등)를 Crossref container title 기준으로 수집
- `crossref_raw/{venue}_{year}.json` 캐시 + `all_dblp.json` 에 머지

### Step 2. Semantic Scholar로 초록·인용수·concepts 보강
```bash
python step2_openalex.py
```
> 환경변수 `S2_API_KEY`를 설정하면 batch API rate limit이 완화됩니다.

- DOI 보유 논문은 500개씩 batch 쿼리하고 `enriched_checkpoint_*.json` shard에 저장
- DOI 없는 PMLR 논문(CoRL)은 S2 venue bulk → 검증된 title-match 순으로 S2 paper ID를 찾고 `enriched_doi_less_checkpoint.json`에 저장
- 이후 인용수 갱신은 저장된 S2 paper ID를 500개씩 batch 조회하므로 title-match를 반복하지 않음
- 중단해도 재실행하면 체크포인트부터 이어서
- 출력: `all_enriched.json`

### Step 3. 정제·중복 제거·엑셀 생성
```bash
python step3_excel.py
```
작업 내용:
- HTML 엔티티 디코딩 (`&quot;` → `"`)
- DBLP 동명이인 식별자 제거 (`"Tong Qin 0001"` → `"Tong Qin"`)
- 제목 끝 온점 제거 (DBLP 관습)
- 학회 전체 proceedings 표제 행 제외 (저자 없는 것)
- **DOI 중복 제거** — T-RO > IJRR > RA-L > RSS > ICRA > IROS 우선
- **제목+연도 보조 dedup** — DOI 다르지만 같은 논문 (cross-venue 게재)
- 5개 시트 포함 xlsx 출력

### Step 4. 단어장 생성
```bash
python _make_word_book.py
```
초록 → 토큰화 → stop word 제거 → `word_book.json` / `word_book.csv` 출력.

### Step 5. HTML 시각화 생성
```bash
node pack_explorer.mjs            # 배포용 탐색기 원본과 보정 파일 갱신 후 실행
python _make_by_year_html.py      # by_year.html — 연도별 편수
python _make_coauthor_network.py  # coauthor_network.html — 공저자 그래프
```
`_make_all_html.py`는 이전 버전의 기본 표와 논문당 상위 15개 키워드 파일을 생성합니다. 최신 탐색기 화면과 이후 추가된 원본·보정 파일을 포함하지 않으므로 기본 자료를 처음부터 만들 때는 별도 작업 사본에서 실행합니다. 최신 `explorer.html`의 `explorer-sources`에 새 파일을 연결하고 인용수 행 번호를 확인한 뒤 압축본을 생성하세요.

## 데이터 스키마 (`papers` 시트 / CSV)

| 컬럼 | 출처 | 설명 |
|---|---|---|
| `venue` | dedup | ICRA / IROS / RA-L / T-RO / RSS / IJRR / Sci-Rob / SoRo / T-Mech / T-FR / RA-P / T-ASE / RAM / CoRL / iSpaRo / SSRR / HRI / ISMAR / Autonomous Robots / Robotics and Autonomous Systems (primary, 우선순위 규칙 적용 후) |
| `venues_all` | dedup | 같은 논문이 등장했던 모든 venue (쉼표 구분) |
| `year` | DBLP | 발표/발간 연도 |
| `title` | DBLP | 논문 제목 (HTML 엔티티 디코딩 후) |
| `authors` | DBLP | 저자 (세미콜론 구분, 동명이인 식별자 제거) |
| `abstract` | Semantic Scholar / OpenAlex fallback | 초록 |
| `cited_by_count` | Semantic Scholar / OpenAlex fallback | 인용 수 |
| `concepts` | Semantic Scholar / OpenAlex fallback | 자동 분류 토픽 (세미콜론 구분) |
| `doi` | DBLP | DOI (소문자, `https://doi.org/` 프리픽스 제거) |
| `ee` | DBLP | 전자 버전 URL (주로 IEEE Xplore) |
| `pages` | DBLP | 페이지 범위 |
| `dblp_key` | DBLP | DBLP 고유 키 |
| `openalex_id` | OpenAlex | OpenAlex Work ID |

## 참고

- **초록 커버리지**: 전체 97.0%; 오래된 논문과 S2 미색인 논문은 낮음
- **DOI-less citation**: CoRL은 DOI가 없어도 S2 venue/title 검증 fallback으로 수집하며, 현재 1,257편 중 1,236편에 citation이 있음
- **세션 정보**: DBLP에 없음. OpenAlex `concepts`가 대체재 (세밀한 세션 트랙은 IEEE Xplore API 필요)
- **저자 탐색**: Full Explorer에서 저자명 검색하면 해당 저자의 h-index, i10-index, 인용수 히스토그램이 하단에 표시됨
- **큰 파일 분석**: xlsx가 버거우면 `df.to_parquet('x.parquet')` 후 pandas/DuckDB 권장

## 새 venue 추가하려면

DBLP venue는 `step1_dblp.py`의 `venues_config`에 한 줄:
```python
('key', 'dblp/stream', 'LABEL', range(start_year, 2027)),
```
ISSN 기반 저널은 `step1_extra_openalex.py`, Crossref 기반 proceedings는 `step1c_crossref_conferences.py`에 추가합니다. DOI 없는 PMLR 학회는 `step2_openalex.py`의 `DOI_LESS_VENUES`와 `S2_VENUE_NAMES`에 추가하면 venue bulk + 검증된 title-match fallback이 적용됩니다.
그 후 step1 → step2 → step3 순서로 실행. 각 `_make_*.py` 생성기의 `VENUES_CFG` 리스트·색·필터 체크박스에도 LABEL 추가 필요.

## Credit

- **DBLP** (https://dblp.org/) — 메타데이터
- **Semantic Scholar** (https://www.semanticscholar.org/product/api) — 초록·인용수·분야, DOI-less CoRL title/venue 매칭
- **OpenAlex** (https://openalex.org/) — DBLP 미색인 venue 수집과 S2 미색인 데이터 fallback
- **Chart.js** — 시각화

## CoRL 2026 programme addition — 2026-10-15

At this snapshot, Full Explorer contained 95,386 papers, including all 687 CoRL 2026 programme papers (21 Oral, 72 Spotlight, 594 Poster only). Existing 94,699 explorer rows and their citation values are unchanged. The year explorer, Excel exports and coauthor network retain their earlier snapshots; the table above describes Full Explorer.

- Source snapshot: `pipeline/publisher_raw/corl_programme_2026.json`, from https://www.corl.org/program.
- Available author lists: 511; abstracts: 511; canonical paper-level institution lists: 480. Source details and sessions are linked through the dedicated CoRL explorer.
- New citation counts remain unknown: displayed as N/A and omitted from citation summaries. No full citation refresh was performed.
- `_programme.py` checks exact venue/year/URL/title against the committed snapshot so verified papers survive missing-author and DOI-less cleanup. No fake authors or DOIs were added.
- `refresh_publisher_sources.py merge` restores the snapshot after raw-data rebuilding. `step2_openalex.py` retains `publisher_abstract`; `_make_word_book.py` indexes programme abstracts by detail URL. `step3_excel.py` uses the same narrow keep rule for future exports.
- Validation: all 687 programme IDs and unique titles present; all existing eight-field explorer rows identical; 511 new abstracts indexed; JavaScript syntax and browser filters checked.

## Journal refresh — 2026-10-16

At this snapshot, Full Explorer contained **95,902 papers** after adding **516 journal papers**
(443 from 2026 and 73 from 2025) across all ten journals. Crossref publisher
deposits were retrieved by exact ISSN for publication dates from 2025-01-01
through 2026-10-16. Cursor pagination was checked against each source total.
OpenAlex cursor pagination now requires an API key, so this refresh uses Crossref.

| Journal | Added |
|---|---:|
| RA-L | 73 |
| T-RO | 33 |
| IJRR | 14 |
| RAM | 6 |
| Sci-Rob | 13 |
| SoRo | 6 |
| T-Mech | 124 |
| T-FR | 14 |
| RA-P | 7 |
| T-ASE | 226 |

All 95,386 existing records remain, with their citation counts unchanged.
All 61,879 conference rows, including the 687 CoRL 2026 programme papers,
are identical to the previous explorer snapshot. Of the 516 added papers,
101 have unknown citation counts and are displayed as N/A; unknown journal
citations are excluded from citation statistics. Existing journal metadata
is only filled where missing. No full citation refresh was performed.

Reproducible source collector: `pipeline/refresh_journals_crossref.py`.
Source snapshots: `pipeline/publisher_raw/*_crossref_2026-10-16.json`.
Validation counts: `pipeline/journal_refresh_2026-10-16.json`.
The Excel exports, year explorer and coauthor network retain their previous
snapshots; this update refreshes Full Explorer and its word book.

ICRA 2026 papers are available on IEEE Xplore (example:
[R2BC](https://ieeexplore.ieee.org/abstract/document/11697586),
added 2026-09-30). ICRA was checked only and was not imported in this journal update.

## ICRA 2026 proceedings refresh — 2026-10-16

At this snapshot, Full Explorer contained **97,777 papers**, including **all 1,875 ICRA 2026
proceedings papers** registered in Crossref as of 2026-10-16. The exact container
title filter returned 1,882 records; all were retrieved by cursor pagination and
validated against the `10.1109/icra57385.2026.` DOI prefix. Seven non-paper
cover/index/contributor/commentary entries were excluded. Journal presentations
at ICRA are not additional proceedings publications and retain their journal entries.

- ICRA total: 32,487. Existing 95,902 explorer rows are identical, including the
  journal additions from the preceding refresh and all their citation values.
- All 1,875 new papers have Semantic Scholar citation counts; 1,874 have abstracts.
- One missing Crossref author list was filled using an exact DOI match in Semantic Scholar.
- Collector: `pipeline/refresh_icra_2026.py`.
- Source snapshot: `pipeline/publisher_raw/icra_2026_crossref_2026-10-16.json`.
- Coverage verification: `pipeline/icra_refresh_2026-10-16.json`.
- Full Explorer and its word book are updated. Excel, year explorer and coauthor
  network retain their previous snapshots.

## SSRR 2026 programme addition — 2026-10-16

Full Explorer now contains **97,823 papers**, including all **46 SSRR 2026
accepted programme papers** from the user-specified [SSRR explorer](https://gisbi-kim.github.io/conference-explorers/ssrr2026/#finder).
SSRR totals 939 papers. All 97,777 existing explorer rows remain identical.

The source is the owner-supplied accepted-papers programme, not independently
verified IEEE proceedings. All titles, full author lists, seven sessions and six
award-finalist labels are preserved in the snapshot. Session times describe session
starts, not individual talks. No DOI, abstract, affiliation or citation was supplied.
Citations display N/A and do not enter citation statistics. Titles link to the
source explorer filtered by exact title; these are programme links, not full text.

- Original source: `pipeline/ssrr2026_source.json`.
- Normalized snapshot: `pipeline/publisher_raw/ssrr_programme_2026.json`.
- Reproducible import: `pipeline/import_ssrr_programme_2026.py`.
- Validation: `pipeline/ssrr_refresh_2026-10-16.json`; all 46 records present,
  complete authors preserved, existing rows unchanged, and DOI-less exceptions
  require exact snapshot venue/year/title/URL matches.
- Existing `refresh_publisher_sources.py merge` also restores this snapshot.
- Excel, year explorer and coauthor network retain their earlier snapshots.

## Autonomous Robots 추가 (2026-11-28)

[Explorer에서 Autonomous Robots 보기](explorer.html?v=auro). 1994~2026년 연구·리뷰 논문 1,611편을 수록했습니다. 2017년 이후는 701편입니다. [Springer 논문 목록](https://link.springer.com/journal/10514/articles)의 논문 유형과 Crossref DOI를 대조하고 사설, 서문, 정정 공지를 제외했습니다. 발행 연도는 권호 발행 연도를 우선합니다.

인용수는 DOI가 일치하는 Semantic Scholar 1,550편과 OpenAlex 61편에서 가져왔습니다. 초록을 확보한 370편은 검색 결과의 단어 구름과 초록 미리보기에 반영했습니다. 이번 추가의 대상은 Full Explorer입니다. 별도 연도별 페이지, Excel 다운로드 및 공저자 그래프에는 각자의 기존 기준일이 적용됩니다.

서지 목록을 갱신하려면 PDF 쪽수 확인용 PyMuPDF(`pip install pymupdf`)를 설치하고 `pipeline`에서 `python refresh_auro.py`를 실행합니다. [저널 스냅샷](pipeline/publisher_raw/auro.json)은 다음 Step 2 보강과 전체 빌드에 사용됩니다.

2026-11-29에 Springer 출판본 PDF와 공식 페이지 범위로 쪽수가 비어 있던 120편을 보완했습니다. Explorer에서 Autonomous Robots 1,611편 모두의 쪽수를 확인할 수 있습니다. 보완한 논문의 쪽수와 출처 링크는 저널 스냅샷의 `page_count`와 `page_count_source` 필드에 기록합니다.

## Robotics and Autonomous Systems 추가 (2026-11-29)

[Full Explorer에서 저널 보기](explorer.html?v=ras&sort=year-desc). 현 저널명과 ISSN `0921-8890`으로 등록된 1988~2026년 논문 4,525편을 수록했습니다. 2017년부터는 2,137편입니다. Crossref에 등록된 Elsevier 서지에서 편집 자료와 정정 공지를 걸러내고 동일한 출판사 논문 식별자(PII)를 가진 중복 기록을 병합했습니다. 제목이 같은 별개의 논문은 부제와 페이지 범위로 구분했습니다.

정규 페이지 범위, 출판본 PDF 또는 기관 저장소 서지로 3,168편의 쪽수를 확인했습니다. 1,357편의 쪽수는 아직 미확인입니다. 여섯 자리 논문 번호는 별도 필드에 보관합니다. 인용수는 DOI로 매칭한 Semantic Scholar와 OpenAlex에서 4,523편을 확인했습니다.

`pipeline`에서 `python refresh_ras.py --through-year 2026`을 실행하면 [저널 스냅샷](pipeline/publisher_raw/ras.json)을 갱신할 수 있습니다. 스냅샷은 Step 2 보강과 이후 전체 빌드에서 사용됩니다. 이번 배포 대상은 Full Explorer입니다.

## 저널·학회 논문 갱신 (2026-11-29)

12개 저널의 Crossref 출판사 메타데이터와 6개 학회의 IEEE Crossref, RSS 공식 논문집, PMLR, 공식 프로그램을 2025~2026년 범위에서 대조했습니다. Full Explorer에 636건을 추가했습니다 (RA-L 171편, T-RO 37편, IJRR 24편, RAM 2편, Sci-Rob 16편, SoRo 5편, T-Mech 87편, T-FR 4편, RA-P 9편, T-ASE 172편, IROS 1편, iSpaRo 108편). IROS 2026 프로그램에 이미 있던 1,291편에는 공식 DOI를 연결했습니다. iSpaRo 2026의 108건은 [공식 최종 프로그램](pipeline/publisher_raw/isparo_programme_2026.json)에서 확인한 발표 제목과 발표자를 싣습니다.

쪽수는 확인 가능한 페이지 범위로 계산했고, 이번에 추가하거나 DOI를 연결한 항목의 인용수는 OpenAlex에서 확인했습니다. 조회되지 않은 값은 N/A로 표시합니다. [서지 스냅샷](pipeline/publisher_raw/refresh-2026-11-29.json)은 이후 데이터 빌드에 사용합니다. 이 갱신은 Full Explorer와 홈페이지 집계를 대상으로 합니다.

## IEEE RAM 2026년 12월호 (2026-12-15)

[Full Explorer에서 33권 4호 보기](https://gisbi-kim.github.io/robopaper-atlas/explorer.html?v=ram&q=RAM+33%284%29) · [호별 서지 데이터](explorer_data/ram-33-4.js)

IEEE 목차와 Crossref의 최종 출판 정보를 대조해 일반 논문 14편, 서베이 3편, 튜토리얼 1편을 기존 DOI에 연결했습니다. 5편의 연도와 4편의 쪽수를 바로잡고 제목 및 저자 누락을 보완했습니다. RAM 전체는 1,761편이며 2026년은 88편입니다. 인용수와 Excel은 기존 값을 유지합니다.
