"""Publish journal updates weekly and source-matched citation counts monthly.
Run from the repository root. The observation branch never changes the Explorer.
"""

import urllib.error
import datetime as dt, gzip, json, os, pathlib, sys, time, urllib.parse, urllib.request, xml.etree.ElementTree as ET

root = pathlib.Path("insights/data")
out = pathlib.Path(os.getenv("ATLAS_OUT", "observations"))
today = dt.datetime.now(dt.timezone.utc).date()
journals = {
    "RA-L": "2377-3766",
    "T-RO": "1552-3098",
    "IJRR": "0278-3649",
    "RAM": "1070-9932",
    "Sci-Rob": "2470-9476",
    "SoRo": "2169-5172",
    "T-Mech": "1083-4435",
    "T-FR": "2997-1101",
    "RA-P": "2995-4304",
    "T-ASE": "1545-5955",
    "Autonomous Robots": "0929-5593",
    "Robotics and Autonomous Systems": "0921-8890",
}


def fetch(base, query):
    url = base + "?" + urllib.parse.urlencode(query)
    for delay in (2, 6, 12):
        try:
            req = urllib.request.Request(
                url,
                headers={
                    "User-Agent": "RoboPaperAtlas/1.0 (https://gisbi-kim.github.io/robopaper-atlas/)"
                },
            )
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 and e.headers.get("x-ratelimit-remaining") == "0":
                raise RuntimeError("Daily allowance exhausted")
            if e.code == 400:
                break
        except (OSError, ValueError):
            pass
        time.sleep(delay)
    return None


def save(path, data):
    blob = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()
    path.write_bytes(gzip.compress(blob, mtime=0) if path.suffix == ".gz" else blob)


def feed(items):
    rss = ET.Element("rss", version="2.0")
    c = ET.SubElement(rss, "channel")
    for k, v in [
        ("title", "RoboPaper Atlas — Journal watch"),
        ("link", "https://gisbi-kim.github.io/robopaper-atlas/insights/#tab=monthly"),
        ("description", "New Crossref records across Atlas journals"),
    ]:
        ET.SubElement(c, k).text = v
    for d, (venue, title, date, issue) in items.items():
        item = ET.SubElement(c, "item")
        for k, v in [
            ("title", f"[{venue}] {title}"),
            ("link", "https://doi.org/" + d),
            ("guid", "https://doi.org/" + d),
            ("description", date + " " + issue),
        ]:
            ET.SubElement(item, k).text = v
    ET.ElementTree(rss).write(out / "feed.xml", encoding="utf-8", xml_declaration=True)


def watch():
    file = out / "journal.json"
    data = json.loads(file.read_text()) if file.exists() else {}
    start = (today - dt.timedelta(days=40)).isoformat()
    for venue, issn in journals.items():
        for offset in range(0, 5000, 500):
            res = fetch(
                "https://api.crossref.org/journals/" + issn + "/works",
                {
                    "filter": f"from-created-date:{start},until-created-date:{today}",
                    "offset": offset,
                    "rows": 500,
                    "select": "DOI,title,created,author,volume,issue",
                },
            )
            time.sleep(1.1)
            if res is None:
                break
            records = res["message"]["items"]
            for x in records:
                if not x.get("author") or not x.get("title"):
                    continue
                title = " ".join(x["title"][0].split())
                if title.lower().startswith(
                    (
                        "editorial",
                        "correction to",
                        "corrigendum",
                        "erratum",
                        "table of contents",
                    )
                ):
                    continue
                data[x["DOI"].lower()] = [
                    venue,
                    title,
                    x["created"]["date-time"][:10],
                    "/".join(filter(None, [x.get("volume"), x.get("issue")])),
                ]
            if offset + len(records) >= res["message"]["total-results"] or not records:
                break
    if not data:
        raise RuntimeError("No records")
    recent = dict(
        sorted(
            [(d, x) for d, x in data.items() if x[2] >= start],
            key=lambda a: a[1][2],
            reverse=True,
        )
    )
    if recent:
        save(file, recent)
        feed(recent)


def snapshot(part):
    ds = sorted(
        {
            x[5]
            for n in [0, 1]
            for x in json.load(gzip.open(root / f"papers{n}.gz"))
            if x[5]
        }
    )
    fn = out / f"{today:%Y-%m}-{part}.gz"
    counts = json.load(gzip.open(fn)) if fn.exists() else {}
    extra = out / f"links-{part}.gz"
    links = json.load(gzip.open(extra)) if extra.exists() else {}
    ds = ds[part::2]
    for j in range(0, len(ds), 100):
        block = ds[j : j + 100]
        try:
            res = fetch(
                "https://api.openalex.org/works",
                {
                    "filter": "doi:" + "|".join(block),
                    "per_page": 100,
                    "select": "id,doi,cited_by_count,authorships,counts_by_year,referenced_works",
                },
            )
        except RuntimeError:
            break
        if res:
            for w in res["results"]:
                d = (w.get("doi") or "").lower().split("doi.org/")[-1]
                if d in block and isinstance(w.get("cited_by_count"), int):
                    counts[d] = [w["cited_by_count"], "OpenAlex"]
                    places = sorted(
                        {
                            (i["country_code"], i.get("display_name") or "")
                            for a in w.get("authorships", [])
                            for i in a.get("institutions", [])
                            if i.get("country_code")
                        }
                    )
                    series = {
                        str(e["year"]): e["cited_by_count"]
                        for e in w.get("counts_by_year", [])
                    }
                    links[d] = [
                        w["id"].split("/")[-1],
                        [x.split("/")[-1] for x in w.get("referenced_works", [])],
                        series,
                        places,
                        str(today),
                    ]
        time.sleep(0.3)
    if not counts:
        raise RuntimeError("No matched records")
    save(fn, counts)
    save(extra, links)
    index = out / "archive.json"
    meta = json.loads(index.read_text()) if index.exists() else {}
    meta[fn.name] = [str(today), len(counts), extra.name]
    save(index, meta)


if __name__ == "__main__":
    out.mkdir(parents=True, exist_ok=True)
    if sys.argv[1] == "watch":
        watch()
    else:
        snapshot(int(sys.argv[1]))
