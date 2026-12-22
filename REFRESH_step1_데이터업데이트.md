# Step 1 — 인용수·데이터 재조사 가이드

전체 리프레시 3단계 중 첫 번째 단계 (raw 데이터 → enriched → xlsx + 자동 HTML).

OpenAlex의 인용수는 시간이 지나며 바뀌고, DBLP에도 새 연도 데이터가 추가됩니다.
한번씩 이 파일을 Claude에게 주고 아래 프롬프트를 실행시키면 본 단계가 최신화됩니다.

> 데이터/네트워크/랜딩까지 한 큐로 가려면 **[REFRESH.md](REFRESH.md)** 한 줄로 시작.

---

## 👉 Claude에게 줄 프롬프트 (아래 전체 복사)

```
REFRESH_step1_데이터업데이트.md 보고 인용수·데이터 재조사 해줘.
```

---

## Claude가 할 일 (체크리스트)

### 1) 새 연도 확인 & 사용자에게 질문

- `step1_dblp.py`의 `venues_config`에서 각 venue의 현재 `range` 확인
- 이번 년도(시스템의 today 기준) 이후 연도가 `range`에 없으면 사용자에게:
  > "현재 수집 범위는 ~XXXX년까지입니다. 새 연도(YYYY)도 추가할까요?"
- 사용자 답변에 따라:
  - **예**: `venues_config`의 `range` 종료값을 확장 → `python step1_dblp.py` 실행 (캐시된 연도는 스킵, 새 연도만 수집)
  - **아니오**: 이 단계 건너뛰기

### 2) 인용수 갱신 방식 사용자에게 질문

> ⚠️ **중요**: `step2_openalex.py`는 S2 기반으로 전환되었음 (초록 + 인용수 통합).
> 기본적으로 체크포인트에 `cited_by_s2` 없는 DOI만 새로 받습니다. DOI 없는 PMLR
> 논문(CoRL)은 S2 venue bulk + 검증된 title-match로 paper ID를 찾은 뒤 별도
> `enriched_doi_less_checkpoint.json`에 저장합니다. 기존 논문의 인용수는 캐시된 옛 값 그대로 유지됩니다.
>
> **풀 refresh는 비용이 큽니다 (~10~90분, S2 API key 유무 따라)**. 기본 정책은
> "신규 venue 추가 직후엔 굳이 안 하고, **3개월에 한 번 정도** 돌리는 것"입니다.
>
> 따라서 사용자에게 직접 물어보세요:
>
> > "지난 인용수 refresh 시점이 오래 됐나요? 옵션:
> >   - (0) **건너뛰기** — 신규 추가 DOI만 자동으로 fresh, 기존은 캐시 유지
> >   - (1) **최근 7년** (2019~현재) — 약 5~20분, 주요 변동 논문 커버
> >   - (2) **전체** — 약 10분(API key) ~ 90분(무인증), 모든 ~91k 논문 (3개월에 한 번 권장)"
>
> 사용자 응답을 받기 전에는 절대 (1) 또는 (2)를 임의로 실행하지 말 것.

- **(0) 건너뛰기**: 신규 venue/연도 추가만 했다면 step1*.py 실행 후 곧장
  `python step2_openalex.py` 실행해도 됨 — 신규 DOI와 신규 DOI-less PMLR 논문만 자동 fetch.
- **(1) 최근 7년**: `python refresh_recent.py 2019` → DOI citation을 제거하고 DOI-less S2 ID는 보존한 채 재조사 표시 → `python step2_openalex.py`
- **(2) 전체**: checkpoint를 삭제하지 말고 `python step2_openalex.py --refresh`
  (백그라운드로 돌리고 진행상황은 출력 모니터링)

`enriched_checkpoint_*.json`의 mtime을 보면 마지막 전체 refresh가 언제였는지 추정 가능 — 3개월 이상 됐으면 사용자에게 (2) 권유.

> **S2 API key**: `https://www.semanticscholar.org/product/api` 에서 무료 신청.
> 환경변수 `S2_API_KEY=<key>` 설정하면 rate limit 완화 → 전체 refresh가 훨씬 빠름.

### 2b) ~~Semantic Scholar 인용수 교체~~ (deprecated)

`step2b_semanticscholar.py`는 `step2_openalex.py`로 통합됨. 더 이상 별도 실행 불필요.
기존 checkpoint에 `cited_by_s2` 없는 DOI가 있다면 `python step2_openalex.py`가 자동 처리.

### 3) 산출물 재생성 (전부 돌림)

#### DBLP 접근 불가 시 공식 출처 보완 (2026-09-08 추가)

DBLP가 HTTP 200으로 봇 확인 HTML을 반환할 수 있습니다. 이 경우 기존 DBLP 캐시를
보존하고 다음 명령으로 최근 2025·2026년 자료를 보완합니다. 새 갱신 시에는
`refresh_publisher_sources.py`의 `YEARS`도 확인하세요.

```bash
python step1_extra_openalex.py --refresh-cache --years 2025,2026 --no-merge
python refresh_publisher_sources.py journals
python refresh_publisher_sources.py conferences
python refresh_publisher_sources.py rss
python refresh_publisher_sources.py corl
python refresh_publisher_sources.py merge
python step2_openalex.py
```

저널은 OpenAlex의 정확한 저널명·ISSN, IEEE 학회는 Crossref의 정확한 DOI stem,
RSS·CoRL은 공식 proceedings를 사용합니다. 결과는 `publisher_raw/`에 출처를 보존하여
저장됩니다. `merge`는 기존 DBLP 연도·식별자를 유지하고 venue+DOI/URL로 신규 자료를
추가합니다. DBLP 재수집으로 `all_dblp.json`을 다시 만든 뒤에도 `merge`를 실행하여
보완 캐시를 복원하세요. 공개되지 않은 최신 proceedings는 0편으로 기록될 수 있습니다.

필요 패키지: `requests`, `beautifulsoup4` (기존 생성기 의존성은 별도).

```bash
cd pipeline
python step3_excel.py             # ../robopaper_atlas_all.xlsx
cd .. && python pipeline/_split_by_venue.py && cd pipeline  # ../by_venue/*.xlsx
python _make_word_book.py         # word_book.json / word_book.csv
# 아래 원본·보정 파일 갱신 안내에 따라 입력을 먼저 준비합니다.
node pack_explorer.mjs            # ../explorer.html과 ../explorer_data/fast/
node pack_explorer.mjs --check
python _make_by_year_html.py      # ../by_year.html
python _make_xlsx_preview.py      # ../dataset_preview.html
python _make_coauthor_network.py  # ../coauthor_network.{html,json}
python _enrich_communities.py     # Leiden + TF-IDF → community 필드 주입
```

**탐색기 배포본 갱신** — [README](README.md#탐색기-첫-로딩과-갱신)를 참고하세요. 기존 `_make_all_html.py`는 이전 버전의 화면으로 덮어쓰므로 별도 작업 사본에서 기본 데이터 생성에만 씁니다. 배포용 `explorer.html`의 `explorer-sources`에 원본과 최신 보정 스크립트를 순서대로 연결하고, 인용수 파일의 행 번호가 새 목록과 일치하는지 확인합니다. `pack_explorer.mjs`는 이 목록을 입력으로 사용합니다. 새 압축 파일과 HTML을 함께 배포하고 검색·공유 링크·워드클라우드를 검증합니다.

> `_enrich_communities.py`는 `_make_coauthor_network.py`가 만든
> `coauthor_network.json`을 in-place로 수정합니다. 반드시 네트워크 생성 **다음**에
> 실행하세요. 필요 패키지: `networkx · leidenalg · igraph · scikit-learn`.

### 4) 검증

- 재생성된 탐색기의 "Data updated YYYY-MM-DD"가 오늘 날짜인지
  > 이 날짜는 데이터 생성일입니다. 인용수 조회 시점은 논문마다 다르며,
  > 전체 refresh를 실행하지 않았다면 기존 인용수는 캐시된 값입니다.
- xlsx `summary` 시트 첫 행 "Data updated"도 오늘 날짜인지
- 엑셀이 열려있어 저장 실패했다면 닫게 해달라고 요청

### Invariant 정리 (step3·_make_all_html에서 자동 적용 — 새 venue 추가시에도 그대로 적용됨)

데이터 들어올 때 자동으로 걸러지거나 정리되는 규칙들 — 새 venue를 추가하든 인용수만 새로
받든 항상 동일하게 적용됨. 코드 위치는 [`_clean.py`](_clean.py), [`step3_excel.py`](step3_excel.py),
[`_make_all_html.py`](_make_all_html.py).

| 규칙 | 위치 | 처리 |
|---|---|---|
| Front-matter 제거 | `_clean.is_front_matter` | "Editorial", "Table of Contents", "Front Cover" 등 비논문 행 drop |
| 비영어 번역본 중복 제거 | `_clean.is_translated_dup` | OpenAlex가 같은 논문의 일본어/중국어 번역 레코드를 별개 work로 기록한 경우 (DOI 없음, 제목에 CJK 문자 또는 `【Powered by NICT】`) |
| DOI 없는 행 drop | step3 / _make_all_html | 거의 다 학회 proceedings volume 표제 ("Robotics: Science and Systems XX, …") 같은 비논문 |
| DOI 기반 dedup | step3 / _make_all_html | 같은 DOI가 여러 venue에 등장하면 `_DEDUP_ORDER` (저널 우선) 기준으로 primary venue 결정, `venues_all`에 다 기록 |
| 제목+연도 dedup (within-venue only) | step3 / _make_all_html | 같은 venue 안에서 DOI만 다른 중복만 합침. **다른 venue 간(저널↔학회)에 같은-제목·같은-연도 있어도 절대 합치지 않음** — 보통 별개 publication (저널 확장본 vs 학회 원본) |
| Pages 백필 | step2_openalex.py | DBLP가 `pages` 필드를 비워둔 경우 (특히 IJRR 2018~2021 ~280편) OpenAlex `biblio.first_page-last_page` 로 자동 채움 — 신규 DOI fetch 때 자동 적용. 기존 캐시 entry는 자체적인 backfill 안 됨 → `enriched_checkpoint`에서 해당 DOI 삭제 후 step2 재실행 (예: `python3 -c "from _checkpoint import load_checkpoint, save_checkpoint; ..."` 패턴) |
| Page count 정리 | _make_all_html `_clean_page_count` | 2~50쪽만 정상값으로 인정. IJRR / T-RO 만 cap을 100으로 올림 (장문 survey 허용). 그 외 값(early-access "1-1", DBLP proceedings span "1827-18533" 등)은 0 → 화면에 `N/A` 표시 |

### 5) 다음 단계로

본 단계가 끝났으면:
- 공저자 네트워크 재빌드는 **[REFRESH_step2_공저자네트워크.md](REFRESH_step2_공저자네트워크.md)**
- 그 후 landing 페이지(`index.html`)·`README.md` 통계 동기화는 **[REFRESH_step3_랜딩페이지.md](REFRESH_step3_랜딩페이지.md)**
- 셋 다 한 번에 돌리는 흐름은 [`REFRESH.md`](REFRESH.md) 참고

---

## 파일 구조

| 파일 | 역할 |
|---|---|
| `step1_dblp.py` | DBLP에서 venue별 연도별 메타데이터 수집 (캐시: `dblp_raw/`) |
| `step2_openalex.py` | **Semantic Scholar**로 초록·인용수·분야 보강 (DOI: `enriched_checkpoint_*.json`, DOI-less: `enriched_doi_less_checkpoint.json`) |
| `_doi_less_checkpoint.py` | DOI 없는 PMLR 논문의 DBLP-key 기반 S2 ID/checkpoint 관리 |
| `step2b_semanticscholar.py` | ~~deprecated~~ — step2_openalex.py에 통합됨 |
| `step1_extra_openalex.py` | DBLP 미색인 저널(SoRo/TMech 등)을 OpenAlex ISSN으로 수집 (여전히 OpenAlex 사용) |
| `step2_openalex_legacy.py` | 구버전 OpenAlex 기반 enrichment (참고용, 미사용) |
| `step3_excel.py` | 정제·dedup 후 xlsx 생성 |
| `_make_all_html.py` | 전체 탐색기 HTML |
| `_make_by_year_html.py` | 연도별 편수 HTML |
| `_make_xlsx_preview.py` | xlsx 시트 미리보기 HTML |
| `_make_coauthor_network.py` | 공저자 네트워크 HTML + JSON |
| `_enrich_communities.py` | 네트워크 JSON에 Leiden 커뮤니티·토픽 라벨 주입 |
| `refresh_recent.py` | 체크포인트에서 특정 연도 이후 항목 제거 (선택적 refresh용) |

## 수집 venue 현황

| venue | Source | 시작 연도 |
|---|---|---|
| ICRA | DBLP `conf/icra` | 1984 |
| IROS | DBLP `conf/iros` | 1988 |
| RA-L | DBLP `journals/ral` | 2016 |
| T-RO | DBLP `journals/trob` | 2004 |
| RSS  | DBLP `conf/rss` | 2005 |
| IJRR | DBLP `journals/ijrr` | 1982 |
| Sci-Rob | DBLP `journals/scirobotics` | 2016 |
| SoRo | OpenAlex ISSN `2169-5172` | 2014 |
| T-Mech | OpenAlex ISSN `1083-4435` | 1996 |
| T-FR | OpenAlex ISSN `2997-1101` | 2024 |
| RA-P | OpenAlex ISSN `2995-4304` | 2025 |
| T-ASE | OpenAlex ISSN `1545-5955` | 2004 |
| RAM | DBLP `journals/ram` | 1994 |
| CoRL | DBLP `conf/corl` | 2017 |

## 새 venue 추가하려면

**DBLP에 색인된 경우** — `step1_dblp.py`의 `CORE_VENUES` 또는 `OPTIONAL_VENUES`에 한 줄 추가:
```python
('key', 'dblp/stream', 'LABEL', range(start_year, 2027)),
```

**DBLP에 없는 저널** — `step1_extra_openalex.py`의 `EXTRA_VENUES`에 한 줄 추가:
```python
('key', 'LABEL', 'ISSN-NUMBER', range(start_year, 2027)),
```

**PMLR 기반 학회 (CoRL 등)** — DBLP에 DOI가 없어도 `step2_openalex.py`가 S2 venue bulk와
검증된 title-match fallback으로 처리합니다. `DOI_LESS_VENUES`와 `S2_VENUE_NAMES`에 venue를 추가한 뒤
step2 → step3 → HTML 생성 순서로 실행합니다. `step1d_pmlr_doi_resolve.py`는 arXiv DOI 백필이 별도로 필요할 때만 쓰는 선택적 legacy 도구입니다.

그 후 step1 → step2 → step3 → HTML 생성 순서로 실행. 각 `_make_*.py` 상단의 `VENUES_CFG` 리스트에 `{'label', 'id', 'color'}` 한 줄 추가하면 모든 카드/차트/필터에 자동 반영.
