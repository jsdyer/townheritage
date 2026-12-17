# Town Heritage

[Open Town Heritage](https://coolcode.ca/townheritage/). Explore photographs, prints and objects linked to Canadian and European places in Europeana. Check the source and image rights for each record.

<!-- coolcode:guide -->
Choose Halifax or Vancouver, then select a decade and open a record to see why it matched. Check the supplying institution and rights statement before reusing an image. Save records in this browser or export citations.
Galway through historic postcards — Start at Salthill, then compare six views of the Spanish Arch. Look for changes in the people, framing and colour before trying to put the cards in order.
Choose 1978 on the World Heritage timeline to see the first twelve sites, then narrow to Canada.
<!-- /coolcode:guide -->

## What it does

- Seven configurable place searches: Halifax, Nova Scotia, Vancouver, Langley BC, Canada, Edinburgh and Amsterdam.
- Real images and source metadata from the Europeana Search API, filtered to openly reusable IMAGE records with previews.
- Search within the capture; filter by institution, rights and recorded decade; sort by title or date.
- Open each item to inspect its source, creator, dates, recorded place fields, licence and exact collection query.
- Save a personal collection locally, share a filtered view, and export source citations. Saved records retain the capture date and metadata even if a later capture no longer includes them.
- Explicit sample coverage, empty-result handling, and missing/ambiguous geographic information. Institution/provider country is never presented as an object's location.

## Publish and refresh

Push source changes to main. GitHub Pages uses the Actions workflow and the checked-in capture. Visitors search that cached file locally without making API calls.

Before refreshing, set the repository Actions secret `EUROPEANA_API_KEY` to the approved Europeana **project** key. Replace any personal review key. Under Actions, run the Town Heritage workflow on main. You can include one extra keyword query. The workflow collects, tests and publishes the next dated sample.

The key stays in the workflow environment and is sent only to `api.europeana.eu` using the preferred `X-Api-Key` header. It is never embedded in URLs, HTML, JavaScript, downloaded JSON or logs. Sanitized records are committed for reproducibility; raw API responses are never saved (Europeana can echo a key in its response). An explicit output scan rejects the capture if credential material is found. Unexpected redirects are rejected without forwarding credentials.

The first `main` push collects and publishes if no saved capture exists (seven real calls with the default configuration). That sanitized capture is committed back to `main` using the repository workflow token. Subsequent pushes reuse it and publish source changes without spending API quota. **A manual `workflow_dispatch` on `main` makes a new capture.** Pull requests only check and build; they never receive the key or publish. There is no cron, inactivity guard, automatic daily harvesting or Cloudflare proxy. A failed collection prevents deployment and leaves the last successful site available.

## Expand or customize

Edit `config/collections.json`. Every collection needs a unique lowercase `id`, a display `title`, a Europeana `query`, and an honest coverage `note`. Add any valid keyword query, not just the starter towns. The workflow's optional `extra_query` appends a collection for one capture without changing the source configuration.

At most 12 collections and 100 returned rows per collection are supported. Defaults use seven sequential calls, 60 rows each and at least two seconds between calls. These limits keep requests small. HTTP 429 stops collection without retrying.

All API calls request `qf=TYPE:IMAGE`, `reusability=open`, `thumbnail=true`, and `profile=rich`. The collector also requires explicit recognized CC0, Public Domain Mark, CC BY or CC BY-SA URIs and excludes records with mixed or unknown rights. Individual media files can carry different rights: verify the specific image at its source before reuse. At least one validated record must be collected overall; individual empty shelves are allowed. Rights filters and counts come from the actual capture. Metadata is not invented to fill empty dates, images, creators or locations. Collection totals are API match counts, not the number of objects represented by the bounded sample. Identical Europeana IDs are deduplicated across collections.

The gallery searches the current sample. Add another place in the configuration or the manual workflow.

## Local development

Python 3.12+ and Node 24+; no production dependencies.

```bash
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Without a real capture, the development build shows an honest “Awaiting its first Europeana capture” state. Test fixtures are not published. To collect locally, place the key in your shell environment privately (do not commit it), then run `python3 scripts/collect.py` and `python3 scripts/build.py --require-data`.

Browser checks use the test-only packages in `tests/browser-requirements.txt`; run `python3 tests/browser_smoke.py` after installing Chromium with Playwright. Tests inject synthetic records only into an isolated temporary copy of the build.

## Sources, rights and privacy

- [Europeana Search API documentation](https://europeana.atlassian.net/wiki/spaces/EF/pages/2385739812)
- [API access and personal/project keys](https://europeana.atlassian.net/wiki/spaces/EF/pages/2462351393)
- [Fair-use policy](https://europeana.atlassian.net/wiki/spaces/EF/pages/2704146433)
- [Europeana terms](https://www.europeana.eu/en/rights/terms-of-use)

Each item links to Europeana, the supplying institution where available, and the image's rights statement. Open reuse can still require attribution or share-alike licensing. CC0 metadata does not make every associated image CC0. An `edmPreview` is a preview; the app does not claim it is a high-resolution original.

This independent application is not endorsed by Europeana. Europeana and source institutions retain their branding and attribution. Saved collections use the namespaced `coolcode:townheritage:saved:v1` local-storage key. Images load from their published source hosts; the shared CoolCode counter records aggregate page opens using only this tool ID. The counter receives no search terms or saved items. Shared view links include the selected filters. It respects Do Not Track and Global Privacy Control; there is no remote collection database.

## Credential regression checks

Tests simulate Europeana echoing a fake key in a successful response and in error JSON. The full collect/build test verifies that the fake key is absent from every published file and captured log. `X-Api-Key` is the only credential transport; raw responses are never retained.

The Galway gallery credits each source in selectable text. The museum cards remain external. Only the Commons Salthill scan and three Library of Congress previews are served locally. No Europeana credentials are needed for these records.

## World Heritage by year

[Browse the 1978 list](https://coolcode.ca/townheritage/world-heritage/?year=1978). The timeline uses the first inscription year of each of 1,273 distinct properties present in the December 2026 UNESCO list. A shared property appears under each participating country but counts only once worldwide. The list cannot reconstruct deletions or earlier boundaries. The source's country labels work even in the absence of ISO codes. Edinburgh, Lunenburg and Amsterdam have links to the local archive browser.

The data in web/world-heritage/sites.json is adapted from [UNESCO WHC001](https://data.unesco.org/explore/dataset/whc001/) and distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). We selected and renamed five fields, sorted by year and site, and added a summary. Images, captions and descriptions are excluded. Europeana rights remain separate. To review a new release, run `python3 scripts/inscriptions.py` or supply a saved export path. Review totals, dates and changed site IDs before adjusting the test and edition labels. Normal Pages builds work offline.
