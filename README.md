# S1 Observatory · 6G NTN threat modeling tool

Explore a rural 5G satellite connection, inspect ten proposed threats and compare how two reviewers score them. The 6G discussion asks which assumptions would change in a future network.

**Revised workspace.** The default database is now `data/s1-review.sqlite3`. First launch loads the revised drafts. Any previous `data/ntn.sqlite3` remains separate. No signatures, source checks or ratings are copied across versions.

Open this folder in VS Code. Python 3.11 or later is the only requirement for the core app. No pip install is needed.

## Start on Windows

Open the VS Code terminal in this folder:

```powershell
py -3 run.py
```

If the Python launcher is unavailable:

```powershell
python run.py
```

Then open <http://127.0.0.1:8000> in a browser. You can also double-click `start-windows.bat`.

## Start on macOS or Linux

```sh
python3 run.py
```

The core works offline after Python is installed. It does not call any external API. It does not need Docker or an LLM or OpenWebUI.

If port 8000 is busy:

```sh
python run.py --port 8001
```

Open <http://127.0.0.1:8001>. Stop with Ctrl+C.

## Start with the Dashboard

The **Dashboard** shows the current database, independently of catalogue filters. Select a count to open the corresponding workflow.

| Measure | What counts | New workspace |
| --- | --- | --- |
| STRIDE coverage | Dated human decisions, including reasoned N/A decisions | 0/66 reviewed, 66/66 documented |
| Threat review | Records marked Reviewed with name and date | 0/10 |
| Source verification | Individual cited evidence entries with a recorded check | 0/17 |
| Independent scoring | Current threat revisions with both initial ratings | 0/10 pairs, 0/20 submissions |
| Assets and boundaries | Separate scope decisions | 0/9 |

The baseline worksheet has 29 links, 22 reasons for no separate threat, and 15 endpoint-only N/A cells. Human outcomes remain pending until entered. No automatic check establishes research completeness.

## Suggested walkthrough

1. Open **Architecture**. Follow the [service overview](docs/architecture/S1-service-overview.png) from the rural device to the 5G Core. Select [Security view](docs/architecture/S1-security-view.png) to trace the trust boundaries and both administration links from C6. Select the diagram to open it full size. **Editable Draw.io** downloads [both pages](docs/architecture/S1-transparent-LEO-NTN.drawio).
2. In **Threat catalogue**, filter C3 and Tampering. Open T-02, inspect its assumptions and export the selected CSV. Only T-02 should appear. Reset to compare T-03 and its [maritime comparison](docs/MARITIME_TO_LEO_MAPPING.md).
3. **Ranking method** explains why T-02 scores F2 × I4 = 8 High. Count the effort to obtain access. Use the highest supported level across confidentiality, integrity, availability, affected users and recovery. Evidence confidence never changes priority. [Read the ten-record audit](docs/IMPACT_RULES.md).
4. **Sources** links evidence entries to editable records. Check the original passages before adding any names or dates. The [R1–R13 audit](docs/SOURCE_AUDIT.md) identifies unresolved locators.
5. In **STRIDE coverage**, open F5 / Spoofing. The endpoints check identities. The flow carries the exchange. Compare the model explanation with the human decision fields.
6. Agree on the case descriptions, freeze the revisions, then use **Independent scoring** separately. If avoiding prior scores matters, start with the [blind packet](review_pack/docs/BLIND_CASES.md) before opening the dashboard. Initial ratings lock. Compare feasibility and impact separately after both submit.
7. **6G transition** explores [future design questions](docs/6G_TRANSITION.md). **Extensibility & Other NTN Applications** shows how to [model maritime connectivity and emergency backhaul](docs/EXTENSIBILITY.md). Only S1 accepts writes.

## Save and reproduce the work

**Save database** downloads a SQLite snapshot. **Export evaluation** includes both raters' history, so wait until both have finished. The role selector relies on trust. Keep the server on localhost. A catalogue edit starts a new revision and reopens affected reviews. Old ratings remain in the history.

To open another database or start a separate rehearsal, use a different file and port. On Windows replace `python3` with `py -3`.

```sh
python3 run.py --db data/rehearsal.sqlite3 --port 8001
```

A new file uses [the seed](data/seed.json). Existing databases retain their own catalogue. Keep old data as a historical record. To inspect an older database, work on a copy. Its four-dimension scores, attributions and sign-offs predate this revision. A scored edit now requires all five dimensions and current control labels. Do not mix earlier checks with the new assessment. The packaged seed needs no review-pack import.

Open [web/backup.html](web/backup.html) directly for a read-only viewer with filters, worksheet explanations and CSV export. It contains fixed counts. Rebuild from the working database with `python3 scripts/build_backup.py`, or from a new draft database with `python3 scripts/build_backup.py --seed`. Review the contents before distributing a snapshot. The [screenshots](docs/screenshots/dashboard.png) show this revision. Earlier videos are historical.

## Verification

```sh
python3 -m unittest discover -s tests
python3 -m unittest discover -s review_pack/tests
python3 review_pack/check_local_setup.py
```

The test suites use temporary databases. The setup check defaults to the automated Buildcheck label, starts the real app on a temporary port, and reports local software checks. [Testing](docs/TESTING.md) and [Evaluation](docs/EVALUATION.md) cover the separate technical and human work.

## Optional Docker

```sh
docker compose up --build
docker compose down
```

Open <http://127.0.0.1:8000> while the container runs. The named volume stores the database separately from native Python. Compose mounts the current seed read-only. The first build needs internet access. Avoid deleting the volume if you need its records.

## Project guide

The [revision summary](docs/REVISION.md) lists the proposed decisions, every changed file and the contents of the review copy.

- [REST API](docs/API.md) · [Requirements](docs/REQUIREMENTS.md) · [Demo](docs/DEMO.md)
- [Scoring and validation](ntn/domain.py) · [Persistence](ntn/repository.py) · [Schema](ntn/schema.sql) · [HTTP routes](ntn/server.py)
- [Review materials](review_pack/README.md) · [Supplied project evidence](evidence/supplied/)

Local backups, including `.bionic-backups`, may contain superseded claims and working data. Use the current seed and documentation for submission. Git archives and Docker builds exclude that backup directory.
