# Town Heritage

This public CoolCode gallery serves a dated, manually refreshed Europeana sample. Keep the project key in the repository Actions secret EUROPEANA_API_KEY. The browser only needs the published capture.

Keep app source in web/, collector/build code in scripts/, configuration in config/, tests in tests/. Never publish raw API responses or credentials. The first main push collects if no sanitized snapshot exists; later pushes reuse it. Manual workflow_dispatch refreshes the capture. PRs only check. A successful real keyed capture is required for deployment. No synthetic data in published output.

Render source metadata with textContent, validate URLs, preserve per-item licence attribution and source links. Do not equate keyword matches or provider countries with depicted object locations. Saved collections must preserve earlier capture metadata.

Run Node tests, Python unittest, the offline build and Chromium smoke checks. Follow the CoolCode tool lifecycle for catalogue and deployment changes.
