"""Collect Autonomous Robots research and review articles from Springer and Crossref.

Run from pipeline: python refresh_auro.py && python refresh_publisher_sources.py merge
Then use step2_openalex.py for citation/abstract enrichment.
"""
import html
import json
import re
from pathlib import Path
from urllib.parse import unquote

import requests
import pymupdf
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

from step1c_crossref_conferences import _to_record

ISSN = '0929-5593'
JOURNAL = 'Autonomous Robots'
CATALOG = 'https://link.springer.com/journal/10514/articles'
OUT = Path(__file__).parent / 'publisher_raw/auro.json'
ARTICLE_TYPES = {'OriginalPaper', 'Original Research', 'ReviewPaper', 'Research', 'Review'}
# Several older editorial introductions are labeled OriginalPaper in the archive.
FRONT_MATTER = re.compile(
    r"^(?:editorial\b|foreword\b|guest editorial\b|introduction to the special issue\b|"
    r"another journal is born$)|guest editors[’'] introduction$", re.I
)


def springer_catalog(session):
    result = {}
    page, last = 1, 1
    while page <= last:
        response = session.get(CATALOG, params={'page': page}, timeout=60)
        response.raise_for_status()
        soup = BeautifulSoup(response.content, 'html.parser')
        if page == 1:
            pages = [int(n) for a in soup.select('a[href*="page="]')
                     for n in re.findall(r'[?&]page=(\d+)', a['href'])]
            last = max(pages, default=1)
        cards = soup.select('.app-card-open__main')
        if not cards:
            raise ValueError(f'Empty Springer catalog page {page}')
        for card in cards:
            link = card.select_one('h2 a[href*="/article/"]')
            doi = unquote(link['href'].split('/article/')[1]).lower()
            if doi in result:
                raise ValueError(f'Repeated Springer DOI on page {page}: {doi}')
            result[doi] = (link.get_text(' ', strip=True),
                           card.select_one('.c-meta__type').get_text(strip=True))
        page += 1
    return result


def crossref_catalog(session):
    params = {'rows': 500, 'cursor': '*',
              'filter': 'type:journal-article',
              'select': 'DOI,ISSN,container-title,title,subtitle,author,page,abstract,published-print,published-online,published'}
    result = {}
    while True:
        response = session.get(f'https://api.crossref.org/journals/{ISSN}/works', params=params, timeout=90)
        response.raise_for_status()
        msg = response.json()['message']
        before = len(result)
        for item in msg['items']:
            if ISSN not in item['ISSN'] or JOURNAL not in item['container-title']:
                raise ValueError(f"Unexpected journal for {item['DOI']}")
            result[item['DOI'].lower()] = item
        if len(result) == msg['total-results']:
            return result
        if len(result) == before:
            raise ValueError('Crossref pagination ended before reaching the reported total')
        params['cursor'] = msg['next-cursor']


def publisher_page_count(session, row):
    """Read the physical page count from Springer's DOI-specific article PDF."""
    url = f"https://link.springer.com/content/pdf/{row['doi']}.pdf"
    # Verify the PDF's page tree against the typeset page total and article DOI.
    response = session.get(url, timeout=90)
    response.raise_for_status()
    if not response.content.startswith(b'%PDF-'):
        return None
    try:
        with pymupdf.open(stream=response.content, filetype='pdf') as pdf:
            if len(pdf) < 2:
                return None
            identity = re.sub(r'\s+', '', pdf[0].get_text() + str(pdf.metadata)).lower()
            totals = re.findall(r'Page\s*\d+\s*of\s*(\d+)', pdf[1].get_text() + '\n' + pdf[-1].get_text(), re.I)
            if row['doi'] in identity and {int(n) for n in totals} == {len(pdf)}:
                return len(pdf), url
    except pymupdf.FileDataError:
        pass
    return None


def publisher_page_range(session, row):
    url = f"https://link.springer.com/article/{row['doi']}"
    response = session.get(url, timeout=45)
    response.raise_for_status()
    soup = BeautifulSoup(response.content, 'html.parser')
    meta = {m['name']: m.get('content', '') for m in soup.select('meta[name]')}
    first, last = meta.get('citation_firstpage', ''), meta.get('citation_lastpage', '')
    if (meta.get('citation_doi', '').lower() == row['doi']
            and first.isdigit() and last.isdigit() and int(last) >= int(first)):
        return int(last) - int(first) + 1, url
    return None


def fill_page_count(session, row, previous):
    if previous.get('page_count') and previous.get('page_count_source'):
        row.update(page_count=previous['page_count'], page_count_source=previous['page_count_source'])
        return
    # Crossref's explicit page ranges already provide a count.
    span = re.fullmatch(r'(\d+)\s*[-–]\s*(\d+)', row.get('pages', '').strip())
    if span and int(span[2]) >= int(span[1]):
        return
    for lookup in (publisher_page_count, publisher_page_range):
        try:
            measured = lookup(session, row)
        except requests.RequestException as exc:
            print(f"{lookup.__name__} failed for {row['doi']}: {exc}", flush=True)
            continue
        if measured:
            row['page_count'], row['page_count_source'] = measured
            return


def publisher_authors(session, doi):
    response = session.get(f'https://link.springer.com/article/{doi}', timeout=60)
    response.raise_for_status()
    soup = BeautifulSoup(response.content, 'html.parser')
    names = []
    for meta in soup.select('meta[name="citation_author"]'):
        family, _, given = meta['content'].partition(', ')
        names.append(f'{given} {family}'.strip())
    if not names or any('\ufffd' in name for name in names):
        raise ValueError(f'Could not resolve the publisher byline for {doi}')
    return '; '.join(names)


def articles(springer, crossref, session):
    rows = []
    for doi, (title, kind) in sorted(springer.items()):
        if kind not in ARTICLE_TYPES or FRONT_MATTER.search(title):
            continue
        if doi not in crossref:
            raise ValueError(f'Springer article missing from Crossref: {doi}')
        item = crossref[doi]
        row = _to_record(item, JOURNAL, None)
        # Springer also labels different parts of some papers with the same main title.
        subtitle = ' '.join(html.unescape(s) for s in item.get('subtitle', [])).strip()
        row['title'] = f'{title}: {subtitle}' if subtitle and subtitle.casefold() not in title.casefold() else title
        if not row['authors'] or '\ufffd' in row['authors']:
            row['authors'] = publisher_authors(session, doi)
        if not row['year'].isdigit():
            raise ValueError(f'Missing publication year for {doi}')
        row.update(article_type=kind, metadata_source='Springer / Crossref')
        if item.get('abstract'):
            row['publisher_abstract'] = BeautifulSoup(item['abstract'], 'html.parser').get_text(' ', strip=True)
        rows.append(row)
    return rows


if __name__ == '__main__':
    session = requests.Session()
    session.mount('https://', HTTPAdapter(max_retries=Retry(
        total=4, backoff_factor=1, status_forcelist=[429, 500, 502, 503, 504])))
    rows = articles(springer_catalog(session), crossref_catalog(session), session)
    # Keep previously measured values until the normal enrichment step refreshes them.
    previous = {r['doi']: r for r in json.loads(OUT.read_text(encoding='utf-8'))} if OUT.exists() else {}
    for row in rows:
        old = previous.get(row['doi'], {})
        fill_page_count(session, row, old)
        row.update({k: old[k] for k in ('abstract', 'cited_by_count', 'cites_source', 'openalex_id') if k in old})
    tmp = OUT.with_suffix('.tmp')
    tmp.write_text(json.dumps(rows, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    tmp.replace(OUT)
    print(f'{len(rows):,} articles written to {OUT.name}')
