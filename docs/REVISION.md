# Supervisor feedback revision

## Decisions for John and Marius

- The [rating audit](IMPACT_RULES.md) gives reasons for every record. Keep the ten existing numeric F and I values pending approval. The updated dimension profiles explicitly include integrity. F2 is common to the cases, so impact still orders this sample. Confidence remains Low and separate.
- The [source audit](SOURCE_AUDIT.md) lists R1–R13 and the outstanding checks. The maritime payload type is a comparison assumption. Confirm the original service design before treating it as a finding.
- All 66 model positions have explanations. The initial human counts are zero for worksheet and scope decisions, threat reviews, cited evidence checks and independent ratings. All ten proposals remain drafts.

## File-by-file changes

Paths are relative to the project root.

| File | Reason |
| --- | --- |
| `README.md` | Correct earlier completion claims, document the revised database, workflows, commands and scope. |
| `run.py` | Start the new workspace by default and identify the earlier database when present. |
| `data/seed.json` | Supply ten unsigned drafts, five-dimensional impact reasoning, scoped citations, and 66 baseline assessments. |
| `ntn/domain.py` | Define end-to-end feasibility, the five dimensions, the maximum rule, source roles, S1 validation and flow exceptions. |
| `ntn/repository.py` | Validate the baseline, separate model and human records, handle N/A, count current ratings and preserve earlier data in a separate workspace. |
| `ntn/server.py` | Expose aggregate validation counts and serialize dimension objects as JSON in CSV. |
| `web/index.html` | Add Dashboard and applications navigation, page breadcrumb, clear footer and accessible labels. |
| `web/app.js` | Render live counts and priorities, show worksheet reasons, clarify scoring, repair editor fields, and connect Sources and 6G transition to the catalogue. |
| `web/style.css` | Improve typography, responsive layouts, focus states, priorities and contrast. |
| [Architecture files](architecture/) | Replace the old SVG with the service overview and security view. The app serves both PNGs and the editable Draw.io file. The XML contains the first page for pasting into Draw.io. Both offline viewers embed the PNGs. |
| `scripts/build_backup.py` | Build from a working database or fresh seed, show counts and worksheet reasons, and omit individual scoring data. |
| `web/backup.html`, `review_pack/assets/offline-viewer.html` | Rebuild both portable viewers from the same draft workspace. |
| `tests/test_project.py` | Add source, scoring, dashboard, worksheet and export checks. Close SQLite handles before Windows cleanup. |
| `review_pack/tests/test_review_pack.py` | Check proposal parity and N/A positions, correct the backup test name and close its database handle. |
| `review_pack/apply_review.py` | Match legacy rows by fingerprint, block signed imports and stop applying obsolete web patches. |
| `review_pack/check_local_setup.py` | Default to Buildcheck and compare the Dashboard with the catalogue and worksheet. |
| `review_pack/results/Buildcheck-20261214T221023Z.json` | Store the automated Windows check output under its UTC timestamp. |
| `review_pack/README.md` | Explain when an import is necessary and how to review the supplied material. |
| `review_pack/data/original-seed.json` | Replace duplicate superseded text with matching fingerprints. Git revision `95c8723` retains the historical source. |
| `review_pack/data/catalogue-proposals.json`, `review_pack/data/coverage-proposals.json` | Match the current ten proposals and 66 documented model positions. |
| `review_pack/docs/ASSUMPTIONS.md`, `review_pack/docs/START_HERE.md` | Count access acquisition in the boundary rule and T-02 walkthrough. |
| `review_pack/docs/BLIND_CASES.md`, `review_pack/docs/THREAT_REVIEW.md` | Keep case descriptions identical across the unscored packet and proposed score notes. |
| `review_pack/docs/COVERAGE_PROPOSALS.md` | List 66 element-specific reasons with the 15 flow exclusions. |
| `review_pack/docs/SOURCE_CHECKS.md`, `review_pack/docs/VERIFICATION.md` | Narrow R3 and R6 attribution and label earlier checks as historical. |
| `docs/IMPACT_RULES.md` | Describe the rubric, all ten proposed ratings, sensitivity and tie limitations. |
| `docs/MARITIME_TO_LEO_MAPPING.md`, `docs/SOURCE_AUDIT.md` | Separate the modeled relay from the cited findings and identify source gaps. |
| `docs/6G_TRANSITION.md`, `docs/EXTENSIBILITY.md` | Distinguish future design choices from S1 and work through two applications. |
| `docs/API.md`, `docs/REQUIREMENTS.md` | Explain new validation and coverage fields, scope and record provenance. |
| `docs/DEMO.md`, `docs/EVALUATION.md` | Align the walkthrough and blank evaluation instructions with the draft state. |
| `docs/TESTING.md`, `docs/REVISION.md` | Record verification, decisions and the file inventory. |
| `docs/example-filtered-export.csv` | Refresh the C3 and Tampering example with T-02 and JSON dimensions. |
| `docs/screenshots/dashboard.png`, `docs/screenshots/mobile.png` | Capture the desktop and phone Dashboard. |
| `docs/screenshots/catalogue.png`, `docs/screenshots/architecture.png`, `docs/screenshots/method.png`, `docs/screenshots/coverage.png`, `docs/screenshots/consistency.png` | Refresh the five workflow screenshots with real draft data. |
| `compose.yaml` | Mount the current seed read-only alongside persistent data. |
| `.dockerignore`, `.gitattributes` | Keep historical backups and superseded web patches out of container builds and Git archives. |

## Local artifacts

`data/s1-review.sqlite3` is the new local draft workspace. The earlier `data/ntn.sqlite3` remained byte-for-byte unchanged. No database or historical backup is needed to start the review ZIP. The archive omits old demonstration videos, obsolete web patches and historical local backups. They remain in the original working folder.
