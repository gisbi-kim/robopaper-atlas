"""Offline integration test for the two snapshot shards and journal RSS."""

import gzip
import json
import tempfile
from pathlib import Path
from unittest.mock import patch
from xml.etree import ElementTree as ET
import refresh as job


def fake_api(url, params):
    if "crossref" in url:
        paper = {
            "DOI": "10.0000/a",
            "title": ["A & B"],
            "author": [{"family": "Test"}],
            "created": {"date-time": job.today.isoformat()},
        }
        return {"message": {"items": [paper], "total-results": 1}}
    return {
        "results": [
            {
                "doi": "https://doi.org/" + d,
                "id": "https://openalex.org/W" + str(i),
                "cited_by_count": i,
                "counts_by_year": [{"year": 2025, "cited_by_count": i}],
                "referenced_works": ["https://openalex.org/W1"],
                "authorships": [
                    {
                        "institutions": [
                            {"country_code": "KR", "display_name": "University"}
                        ]
                    }
                ],
            }
            for i, d in enumerate(params["filter"][4:].split("|"))
        ]
    }


def test_refresh():
    with tempfile.TemporaryDirectory() as t, patch.object(
        job, "root", Path(t)
    ), patch.object(job, "out", Path(t)), patch.object(
        job, "fetch", fake_api
    ), patch.object(
        job.time, "sleep", lambda _: None
    ):
        for i in range(2):
            job.save(
                job.root / f"papers{i}.gz",
                [[None] * 5 + [f"10.0000/{i}-{j}"] for j in range(105)],
            )
            # The two paper blocks have disjoint DOI sets.
        job.watch()
        assert (
            ET.parse(job.out / "feed.xml").find(".//item/title").text.endswith("A & B")
        )
        for i in range(2):
            job.snapshot(i)
        manifest = json.loads((job.out / "archive.json").read_text())
        shards = [json.load(gzip.open(job.out / f)) for f in manifest]
        assert len(shards) == 2 and not set(shards[0]).intersection(shards[1])
        assert sum(map(len, shards)) == 210 and all(
            min(n[0] for n in s.values()) == 0 for s in shards
        )
        for _, (_, n, f) in manifest.items():
            links = json.load(gzip.open(job.out / f))
            assert len(links) == n and all(w[3][0][0] == "KR" for w in links.values())


if __name__ == "__main__":
    test_refresh()
