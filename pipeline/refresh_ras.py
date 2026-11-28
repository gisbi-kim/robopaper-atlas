"""Refresh the Robotics and Autonomous Systems catalog from the current-title ISSN.

Run from pipeline: python refresh_ras.py --through-year 2026
The standard step2 enrichment consumes the resulting publisher snapshot.
"""
import argparse
from datetime import date
import html
import json
from pathlib import Path
import re

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

from _clean import is_front_matter
from step1c_crossref_conferences import _to_record

VENUE = 'Robotics and Autonomous Systems'
ISSN = '0921-8890'
OUT = Path(__file__).parent / 'publisher_raw/ras.json'
# These separately paginated papers share their main title in Crossref.
# DBLP volumes 4 and 33 retain their distinguishing subtitles.
SUBTITLES = {
    '10.1016/0921-8890(89)90029-8': 'Robotic technology in shipbuilding applications',
    '10.1016/0921-8890(89)90030-4': 'Role of robots in the factory of the future',
    '10.1016/0921-8890(89)90031-6': 'AI in manufacturing: The NBS AMRF as an intelligent machine',
    '10.1016/s0921-8890(00)00080-4': 'Part I. Modeling',
    '10.1016/s0921-8890(00)00081-6': 'Part II. Control',
}
NON_PAPERS = {'editorial', 'paratext', 'erratum', 'retraction', 'book-review', 'conference-abstract', 'other'}
FRONT = re.compile(r'^(?:(?:guest )?editorial\b|preface\b|foreword\b|special issue\b|errat(?:a|um)\b|'
                   r'corrigendum\b|correction to\b|retract(?:ed|ion)\b|withdraw(?:n|al)\b|'
                   r'introducing (?:the .*editorial board|article numbering)|book reviews?\b|call for papers\b|'
                   r'scanning the issue$|introduction$)|\bspecial issue$|\brobotics competition corner\b', re.I)


def crossref_records(session):
    params = {'rows': 500, 'cursor': '*', 'filter': 'type:journal-article',
              'select': 'DOI,container-title,ISSN,title,subtitle,author,published-print,published-online,published,page,article-number,abstract,alternative-id,volume'}
    records = {}
    while True:
        response = session.get(f'https://api.crossref.org/journals/{ISSN}/works', params=params, timeout=90)
        response.raise_for_status()
        message = response.json()['message']
        before = len(records)
        for item in message['items']:
            if ISSN not in item['ISSN'] or VENUE not in item['container-title']:
                raise ValueError(f"Unexpected journal for {item['DOI']}")
            records[item['DOI'].lower()] = item
        if len(records) == message['total-results']:
            return records
        if len(records) == before:
            raise ValueError('Incomplete Crossref catalog')
        params['cursor'] = message['next-cursor']


def openalex_records(session):
    records = {}
    params = {'filter': f'primary_location.source.issn:{ISSN}', 'per_page': 100, 'page': 1,
              'select': 'id,doi,type,cited_by_count,abstract_inverted_index'}
    while True:
        response = session.get('https://api.openalex.org/works', params=params, timeout=60)
        response.raise_for_status()
        batch = response.json()['results']
        for paper in batch:
            if paper.get('doi'):
                records[paper['doi'].lower().removeprefix('https://doi.org/')] = paper
        if len(batch) < params['per_page']:
            return records
        params['page'] += 1


def plain(text):
    text = html.unescape(text)
    if re.search(r'</?[a-z][\w:.-]*(?:\s|/?>)', text, re.I):
        text = BeautifulSoup(text, 'html.parser').get_text()
    return ' '.join(text.split())


def make_catalog(crossref, openalex, previous, through_year):
    # Elsevier occasionally deposited both an early DOI and an issue DOI for
    # the same publisher item identifier (PII). Prefer the issue record.
    by_item = {}
    for doi, item in crossref.items():
        ids = item.get('alternative-id') or []
        key = re.sub(r'[^a-z0-9]', '', ids[0].lower()) if ids else doi
        rank = (bool(item.get('volume')), bool(item.get('page')), len(item.get('author', [])), doi)
        if key not in by_item or rank > by_item[key][0]:
            by_item[key] = (rank, doi, item)
    records = []
    for _, doi, item in sorted(by_item.values(), key=lambda entry: entry[1]):
        oa = openalex.get(doi, {})
        old = previous.get(doi, {})
        row = _to_record(item, VENUE, None)
        title = plain(row['title'])
        if (not row['authors'] or not row['year'].isdigit() or int(row['year']) > through_year
                or is_front_matter(title) or FRONT.search(title) or oa.get('type') in NON_PAPERS):
            continue
        sub = plain(' '.join(item.get('subtitle', []))) or SUBTITLES.get(doi, '')
        row['title'] = title.rstrip(':, ') + ': ' + sub if sub and sub.casefold() not in title.casefold() else title
        row['authors'] = plain(row['authors'])
        row['metadata_source'] = 'Crossref'
        pages = row['pages'].strip()
        article = str(item.get('article-number') or '')
        if article or re.fullmatch(r'\d{6}', pages):
            row['article_number'] = article or pages
        if pages and pages == row.get('article_number'):
            row['pages'] = ''
        if item.get('abstract'):
            row['publisher_abstract'] = plain(item['abstract'])
        if oa.get('id'):
            row['openalex_id'] = oa['id']
        if oa.get('cited_by_count') is not None:
            row.update(cited_by_count=oa['cited_by_count'], cites_source='openalex')
        inv = oa.get('abstract_inverted_index') or {}
        if inv and not row.get('publisher_abstract'):
            row['abstract'] = ' '.join(word for _, word in sorted((p, word) for word, ids in inv.items() for p in ids))
        for field in ('abstract', 'page_count', 'page_count_source'):
            if old.get(field):
                row.setdefault(field, old[field])
        if old.get('cites_source') == 's2' or 'cited_by_count' not in row:
            if isinstance(old.get('cited_by_count'), int):
                row.update(cited_by_count=old['cited_by_count'], cites_source=old['cites_source'])
        records.append(row)
    return records


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--through-year', type=int, default=date.today().year)
    args = parser.parse_args()
    previous = {r['doi']: r for r in json.loads(OUT.read_text(encoding='utf-8'))} if OUT.exists() else {}
    with requests.Session() as session:
        session.mount('https://', HTTPAdapter(max_retries=Retry(
            total=4, backoff_factor=2, status_forcelist=[429, 500, 502, 503, 504])))
        rows = make_catalog(crossref_records(session), openalex_records(session), previous, args.through_year)
    tmp = OUT.with_suffix('.tmp')
    tmp.write_text(json.dumps(rows, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    tmp.replace(OUT)
    print(f'{len(rows):,} papers written to {OUT.name}')
