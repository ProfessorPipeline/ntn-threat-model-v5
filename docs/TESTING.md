# Software verification

Windows verification on 15 December 2026 (Asia/Saigon), Python 3.13.7. These are automated build checks. The independent student exercise, source sign-off and participant usability evaluation are separate.

| Command | Result |
| --- | --- |
| `python3 -m unittest discover -s tests` | 19 passed |
| `python3 -m unittest discover -s review_pack/tests` | 13 passed |
| `python3 review_pack/check_local_setup.py` | 13 checks passed with the [Buildcheck report](../review_pack/results/Buildcheck-20261214T221023Z.json) |
| `docker compose config --quiet` | Configuration parsed. Docker Desktop engine unavailable, container startup untested. |

The report filename uses UTC. On Windows, the `python3` command was mapped to the interpreter selected by `py -3` for the verification session. The application requires Python 3.11 or later and its standard library.

## Automated coverage

- Test cases use disposable databases. They check all 16 matrix positions, impact maxima, end-to-end criteria, source roles, confidence separation, revision conflicts and validity of mappings.
- The model checks cover all 66 worksheet positions and each flow exclusion. Saving a decision requires a reason and a signature. A baseline assessment alone contributes zero human decisions.
- The Dashboard checks count both submissions and current pairs. Editing a rated record leaves earlier ratings in the export and removes them from the current comparison.
- Backup checks cover SQLite integrity, CSV quoting and JSON fields, and a generated snapshot without individual rating reasons. HTTP tests exercise assets, filtering, local writes and errors.
- The review-pack suite compares drafts and proposed cells to the application seed. It checks preview, repeat imports, backups and preservation of reviewed, rated and customized records.

## Browser checks

Headless Chrome opened all nine pages at 1440, 390 and 320 CSS pixels without whole-page horizontal overflow. Wide worksheet tables scroll inside their panels. The matrix has 16 cells. The four priority text and background combinations measured at least 7.2:1 in the browser.

On a disposable database, an edit preserved evidence support labels and the five dimensions. A test N/A decision changed the Dashboard count. A 6G transition link opened its matching catalogue record. No test signatures or scores were written to the draft workspace.

The [Dashboard](screenshots/dashboard.png), [phone view](screenshots/mobile.png), [Threat catalogue](screenshots/catalogue.png), [Architecture](screenshots/architecture.png), [Ranking method](screenshots/method.png), [STRIDE coverage](screenshots/coverage.png) and [Independent scoring](screenshots/consistency.png) captures show the draft workspace. Both offline HTML files opened from local file URLs, showed 66 assessment rows, and produced a CSV download with C3 and Tampering selected. T-02 was the only matching record.

These checks do not establish that either student completed setup, disconnected Wi-Fi, rehearsed the presentation or verified a paper. Record those activities separately in [Evaluation](EVALUATION.md).
