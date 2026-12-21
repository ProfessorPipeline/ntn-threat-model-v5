# C · Independent model and data audit

Session `agent:main:subagent:ad993f9d-6e28-4523-abc7-79d61db539dc`. Branch version4, df80f83. Initial worktree had the untracked brief; preserved. Baseline and C-only retest under separate /tmp/observatory-C* trees, Python 3.11.2, Chromium; Docker CLI unavailable. No working DB or importer run in the source checkout. Only shipping change: `tests/test_seed_contract.py`. No commit/push. No peer findings read.

## Verdicts

| Area | Verdict | Evidence / result |
|---|---|---|
| Baseline and C-only automated retest | PASS | `C/baseline.log`: 19 core, 13 importer/proposal, 13 Buildcheck, fresh viewer build. `C/retest.log`: 22 core, 13 importer/proposal, 13 Buildcheck, fresh viewer. |
| Research model and independent seed derivation | PASS (software consistency only) | `C/seed-derivation.log`, `C/blind-reconciliation.log`. Model has 6 components, 5 flow groups, 4 boundaries, 5 assets; Draw.io has separate service and security pages; F5 branches C6→C3/C4 across TB4. Full worksheet 66: 29 linked, 22 No separate threat, 15 endpoint-only N/A. F5/Spoofing is N/A with no links: C3, C4 and C6 check identities and F5 transports the exchange. Ten blind IDs, titles and mapping sets agree. |
| Draft Dashboard | PASS | Live fresh DB 66/66 documented; 0/66 human, 0/9 scope, 0/10 threat review, 0/17 source use, 0/10 pairs and 0/20 submissions. Counts independently derived from raw proposals and blank seed signatures. |
| Evidence denominator | PASS | Register 17; cited uses independently total R1=8, R3=1, R8=7, P1=1. Synthetic unchecked R1 evidence added to T-02 increments cited to 18 with register unchanged. Unicode, commas and quotes preserved through parsed CSV and JSON nested records. `C/regression.log`. |
| Catalogue/scoring | PASS (API) | Raw product order T-02, 07, 08, 01, 04, 06, 09, 10, 03, 05. T-02 F2 × I4 = 8 High; Low confidence is not a rank input. Synthetic equal products exercise impact tie, ID tie with different confidence, and unscored last. All six API filters/CSV parity and empty result; Dashboard unaffected. Existing tests cover all 16 positions, dimensions, conflict and persistence. |
| Independent scoring | PASS (automated); browser two-profile NOT RUN | Existing suite checks locked first entry, peer hidden until pair, duplicate, separate F/I agreement, escalation and prior-rating history after edit. Role selection is trust-based: raw evaluation export exposes both raters by design and must not be opened during blind work. |
| API / SQLite / importer | PASS (tested behavior) | Documented live read/write paths reconcile with server; native HTTP tests check local-origin rules/error statuses, downloads and SQLite integrity. Review-pack checks exercised preview, backups, repeatability and preservation of rated, reviewed and customized data on isolated databases. |
| Docker and container | BLOCKED | No Docker CLI or engine available here. |
| Integrated candidate | NOT RUN | No integrated candidate digest assigned for this initial review. C-only test retest is not an approval for the redesigned app. |

## Baseline defects and source limits

- **FAIL · Threat review sign-off carries across substantive edits.** Using only synthetic metadata, mark T-02 Reviewed, fetch its current revision, change description and save the full object without a new review action. Revision advances from 2 to 3, but review status, name and date survive; Dashboard still reports 1 reviewed. This conflicts with README's statement that a catalogue edit reopens affected reviews and can misrepresent academic sign-off. See `C/review-revision-repro.log`, `ntn/repository.py:170–194`, `ntn/domain.py:158–167`. Proposed fix: bind sign-off to a revision and require an explicit new review action; invalidate current sign-off on substantive edits, preserve any prior sign-off as history. No backend changes made.
- **Human review pending:** no cited seed use lacks a locator string, but strings do not establish support. R2 has no full-text locator; R4 has no book page; R5 lacks the original matrix table; R6's page range identifies a chapter, not a passage. R3 pagination needs reconciliation and gives no S1 equipment/cost inference. R1/R8 are architecture/control context, not proof of an observed fault or quantitative feasibility. P1/P2 establish provenance, not validation. Follow docs/SOURCE_AUDIT.md and review_pack/docs/SOURCE_CHECKS.md; do not mark any use checked without the original passage, correct edition and human sign-off.
- No participant study, real reviewer input or live NTN measurement performed.
- **Chromium baseline walkthrough:** see `C/browser.log` and `C/browser/` for the actual download and rendered captures.
