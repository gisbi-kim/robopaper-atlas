# Research Insights

Serve the repository root over HTTP and open `/insights/`. This page has its own styles, filters, URL hash and compressed data. It does not import any UI code from the main Explorer. Only the landing page links to it.

In Trends, each active topic uses the same color on its card, both chart legends and both plotted series. The scope card is neutral and empty topic fields take no color.

## Data contracts

* `papers0.gz` and `papers1.gz` contain successive halves of the Explorer in source order. Each record has venue, year, title, authors, citation count or null, DOI, venue list, external URL, citation provider, December batch, and optional track. The concatenated position is the key for the bundled metadata. Preserve positions when adding papers.
* `extra.gz` contains partial country/institution pairs, institution-independent author identifiers, issue records and OpenAlex reference links keyed by position. A work record contains its OpenAlex ID, cited Atlas row numbers, annual counts and total reference count. Keep this file paired with its paper index. A new edition must rejoin metadata by DOI before changing order. The geography layer uses reported affiliations rather than conference locations. Natural Earth 1:110m public-domain country geometry is simplified to SVG paths in `world.gz`.
* `october.gz` contains matching keys from the RSS and trio October exports. `baseline.gz` contains dated December DOI measurements. Count tuples contain count and provider. The client also joins December DOI-less CoRL papers by exact title for the October comparison.
* The December issue list and December additions remain fixed to this edition. The journal feed updates separately from the paper index.

## Maintenance

Run `node insights/export.cjs` from the root to reproduce this edition from the local Atlas scripts. It evaluates repository data scripts, so review any changed inputs first. Run `python insights/test_refresh.py` for offline tests of count collection, XML and monthly archive assembly.

The scheduled [workflow](../.github/workflows/atlas-observations.yml) checks 12 journal ISSNs on Mondays. On the 2nd and 5th of each month it looks up alternating subsets of the sorted DOI list in batches of 100. The same requests collect institution labels, references, and annual citation histories. The branch [atlas-observations](https://github.com/gisbi-kim/robopaper-atlas/tree/atlas-observations) contains only public data. It has no site code. Manual workflow inputs are watch, 0 or 1. Each invocation writes to that branch only.

Citation files are dated. The two links files retain the latest available metadata per DOI. A missing lookup is never converted to zero. Check archive.json for collection dates and matched counts. Provider quotas, delayed deposits and disabled scheduled runs can leave gaps. The viewer can load the latest two monthly snapshots and offers an explicit button for larger metadata downloads. It uses bundled records if the remote branch is unreachable. The observation workflow never edits the Explorer, Excel exports or co-author network.
