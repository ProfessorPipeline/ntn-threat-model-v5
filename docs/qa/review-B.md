# B reciprocal review — frozen f15a5e54e16bd5bf, base df80f83
Manifest checks passed 11/11 after overlay onto a fresh archived /tmp checkout. No shipping edits. Evidence under qa/B/f15/.

## A — shell/styles
- **PASS** Dashboard → C3 + Tampering → T‑02 → actual CSV: one row, 8 High; Low confidence separate. Both Architecture modes and F5/Spoofing (model N/A, human Pending) passed. 16/16 workflow assertions, no recorded browser errors (workflow.json and s1-threats.csv).
- **PASS** at 1366×768: progress ends at y=402, first priority at y=551. **PASS** at 390: all nine mobile destinations; Escape returns focus to menu toggle. **PASS** at 320: no page-wide horizontal overflow in nine route measurements (surfaces.json).
- **PASS** sampled contrast: 15.73:1 primary/canvas; 6.82:1 secondary/panel; 5.55:1 metadata/panel; 6.36:1 amber/selected hover surface; 3.72:1 visible edge/panel. **NOT RUN** exhaustive state contrast and visual focus clipping sweep. Focus destination and Escape were exercised; stylesheet defines 2px amber :focus-visible.
- **FAIL** specific Dashboard design requirement: progress is visible, but desktop CSS still uses a four-column card strip with stacked numbers, not aligned rows with a stable numeric column (web/style.css lines 95–106).
- **PASS** print smoke: live.pdf excludes sidebar/topbar and contains readable application content. **NOT RUN** all-route print pagination review.

## D — generator and viewers
- **PASS** shipped viewers byte-identical; fresh --seed output matches after timestamp normalization. file:// smoke at 320 has both intact embedded 3360px-wide images, 66 worksheet cells, C3 + Tampering returns exactly T‑02, no page overflow or logged errors (surfaces.json). **PASS** print smoke (offline.pdf, text extractable).
- **NOT RUN** offline CSV browser download, visual review of all print pages, and repetition on both paths (one opened; other proven byte-identical).
