# S1 Observatory · Four-agent audit and UI redesign

Work in the supplied `6G-ntn-threat-model-2026-master` checkout. Run a repository-wide audit, implement the visual redesign, test the integrated result and return evidence. Continue through fixes and retesting. A plan or a mockup alone is incomplete.

The audience is two engineering students and an examiner following a rural 5G NTN threat model into a 6G discussion. Make it easy to trace a link, understand a proposed score, find its evidence and see which human decisions remain open. Give the application the restraint of an aerospace specification, the legibility of an RF instrument and the alignment of a Swiss technical publication.

## 1. Run exactly four agents

Use four distinct working agents. If you also do implementation or review, take role A and launch three peers. If you only dispatch tasks, launch A through D. Share this entire brief and the same starting revision with all four. Keep their sessions available through final review. Report their actual session names. If four independent sessions are unavailable, disclose the limitation and leave four-agent approval pending. Never simulate peer approval.

| Agent | Primary responsibility | Files they can edit |
|---|---|---|
| A · Design lead and integrator | Define the grid, typography and visual hierarchy. Implement the shell, responsive navigation and shared styling. Coordinate integration. | `web/index.html`, `web/style.css`, local licensed font assets |
| B · Interaction engineer | Implement all nine views, tables, dialogs, keyboard and touch behavior. Preserve routing, state, requests, form data and downloads. | `web/app.js` |
| C · Model and data reviewer | Independently derive expected results from the seed and project requirements. Audit Python, SQLite, HTTP contracts, scoring, evidence, import safety and exports. Add focused regression tests for gaps. | Test files only |
| D · Browser and offline reviewer | Capture the baseline, test workflows in a real browser, inspect accessibility, print and offline use. Bring both portable viewers into the same visual system. | Presentation in `scripts/build_backup.py`, its two generated HTML outputs and separate browser checks |

Start all four audits in parallel. Use one writer per file. A and B agree on markup, selectors, states and tokens before coding. D uses that same specification. Reviewers send findings to the owner. Never overwrite another agent's work. Keep browser tooling outside the app's runtime dependencies.

## 2. Establish the baseline and protect the research

1. Record the branch, revision, working changes and available tools. Preserve all existing edits. Read project instructions, `README.md`, `docs/{REQUIREMENTS,API,TESTING,EVALUATION,IMPACT_RULES,SOURCE_AUDIT,REVISION}.md` and `review_pack/README.md`. Trace the live routes in `web/app.js`. Treat historical screenshots as context and capture today's interface before changing it.
2. Inventory the tracked files by area. Include launchers, Docker, documentation, supplied requirements, diagrams, seed, schema, server, review pack, tests, generators and generated files. Assign every area an owner and record any exclusions. Leave `.bionic-backups/`, `backups/`, private data, historical recordings and obsolete `review_pack/web_updates/` untouched.
3. Use disposable project copies that include current local edits and omit real databases, SQLite sidecars, backups, secrets and Git internals. Use separate browser profiles, ports and synthetic records. Keep all servers on loopback. Never run the importer against the working project. Never enter real reviewer decisions, source checks, signatures, ratings or dates. Keep automated results separate from academic sign-off.
4. Preserve every existing label, explanation, attribution, ID, route, download, field and interaction. Keep Python 3.11+ with its standard library, SQLite, vanilla HTML/CSS/JS and offline operation. No new framework, build step, external runtime requests, analytics or weaker content security policy.
5. Fix presentation, accessibility and interaction defects within scope. Report unrelated backend, content or research problems with evidence and a proposed fix. Do not silently change the model, scores, claims, API, schema, seed or review history. Leave changes local for review. No push, publication or deployment.

## 3. Design the working surfaces

Start with Dashboard, Architecture and the filtered T-02 catalogue view. Compare the three at desktop and phone widths before applying the system everywhere. Each needs its own reading order. If swapping the headings would make the layouts interchangeable, revise them. Use the actual identifiers as the visual thread across pages. A reader should recognize T-02 in the shortlist, catalogue, evidence register and worksheet by its consistent type, alignment and spacing. Avoid fake instrument readouts, generic SaaS copy and decorative satellite art.

### Materials and type

- Use CSS custom properties. Canvas `#0D0E10`, rail and recesses `#121417`, panels `#16181C`, hover `#1B1E23`, hairlines `#262A31`, stronger separators `#363B44`. Use `#69747E` where a control needs a visible boundary.
- Set primary text in `#E6E8EB`, secondary text in `#9BA1A8` and small metadata in `#87919B`. Reserve `#686F78` for nonessential marks. Signal amber `#D99038` marks selection, focus and boundary IDs. Use its 10% tint sparingly. Use green `#4F9D7A` for local or saved state, vermilion `#C95248` for warning marks and `#E7897F` for warning text. Always write out priority and status.
- Prefer locally bundled IBM Plex Sans and IBM Plex Mono with their licenses. If unavailable, use Segoe UI/system sans and Consolas/system mono and disclose the fallback. No remote font imports, Inter or Geist. Use sans for prose and names, mono for IDs, endpoints and numbers. Enable tabular numerals. Use 22–26 px titles with −0.02em tracking, 14–16 px body text and 11–12 px uppercase section labels with 0.08em tracking.
- Align on a 4 px spacing scale. Let spacing and shared 1 px rules group related material. Use square joins, 2 px tags and at most 4 px corners. Remove repeated card shells, oversized metrics, pill badges, decorative icons, gradients, blue-slate washes, neon, glass, shadows, glow, pulsing, scaling and ornamental telemetry. Allow only brief color or border transitions up to 120 ms. Keep diagrams and icons that convey actual meaning.

### Shell and navigation

Use a 232 px desktop rail with three existing navigation groups, a 2 px amber active rule, a flat selected row and the complete academic credit at the foot. Keep the 48 px utility bar quiet with the current breadcrumb, static green dot, “Local workspace” and “Save database”. Keep the S1 baseline footer. Align title, actions and first data column. Match the favicon and theme color. On phones, replace the clipped horizontal navigation with an accessible menu that exposes all nine destinations, indicates the current view and restores focus on close.

### Give each view a specific job

| Route | Design and acceptance criteria |
|---|---|
| `#dashboard` | Lead with a compact, clickable C1–C5 service path. Set validation progress as aligned rows with a stable numeric column and the existing workflow links. Keep scope visible. Pair priority distribution with the ranked shortlist. At 1366 × 768 the reader should see progress and the first priority without scrolling. |
| `#catalogue` | Use one aligned filter bar above a ranked register and a reading pane. Anchor the selected row to its detail with a matching rule and ID. Show the score calculation, confidence and review state distinctly. Keep reasons, sources, controls and mappings easy to scan. On phones, make returning from detail to the selected row effortless. |
| `#architecture` | Make the drawing the main object. Follow the detailed specification below. |
| `#method` | Set the 4 × 4 matrix beside its interpretation. Align axes, values, band names and record counts. Place feasibility and impact definitions on matching baselines. |
| `#coverage` | Use a connected worksheet with clear row and column headers, local scrolling and visible focus. Distinguish each proposed outcome from its human status. Keep all 66 cells and nine scope decisions reachable. |
| `#consistency` | Use a revision-aware register. Keep the rater selector, lock state and export warning obvious. Align the two reviewers' reasons only once a pair exists. Separate F agreement, I agreement and discussion outcomes. |
| `#sources` | Use a bibliography with a narrow ID column, hanging indents, readable locators, wrapping URLs and direct links to each cited use. |
| `#6g` | Align threat, outlook and reassessment question in a comparison table. Keep each link tied to its exact S1 record. |
| `#applications` | Typeset the maritime and emergency examples as a technical note with numbered steps and readable JSON. Preserve their illustrative status. Only S1 accepts writes. |

### Architecture detail

- Style the existing counts as an inline specification strip. Derive counts from the model. In one full-width frame, align “Transparent LEO NTN access”, the Service overview / Security view switch, PNG, editable Draw.io and full-size actions. Keep the F1/F2 note flush below the drawing.
- Mount the original light PNGs intact on `#14161A`. Keep their aspect ratio, labels and contrast. No image filters, cropping or recoloring. If a 24 px dot grid helps, use a faint local SVG tile only in exposed margins. Keep the selected image, pressed state, alt text, preview, full-size link and PNG download synchronized. Preserve both Draw.io pages.
- Join C1–C6 in a gapless 3 × 2 matrix with shared rules, domain subtitles and asset IDs. Collapse to two columns and then one. Hovering or focusing an asset highlights its matching Protected assets row. Activation by click, Enter or tap brings that row into view without breaking hash routing. Clear temporary highlights on exit.
- Set F1–F5 in a ruled table with mono endpoints. Keep “Same ground domain” neutral for F3. Show both F5 destinations, C6 to C3 and C4 across TB4, with the existing caption. Finish with a 60/40 split between Protected assets and Scope and exclusions, stacked on narrow screens.

## 4. Prove the result

Run the following before and after the changes in separate disposable copies. Create an empty `qa/` folder in each copy. Use the local Python 3.11+ equivalent of `python`. The setup checker launches the default database even with a custom output path, so check the working directory first. Run the final server command in a separate terminal and use the printed loopback URL.

```sh
python -m unittest discover -s tests -v
python -m unittest discover -s review_pack/tests -v
python review_pack/check_local_setup.py --student Buildcheck --output qa/buildcheck.json
python scripts/build_backup.py --seed --output qa/viewer.html
python run.py --host 127.0.0.1 --port 0 --db qa/browser.sqlite3
```

Run `docker compose config --quiet` if available. If an engine is available, check startup and health in an isolated Compose project with its own volume and unused loopback port. Distinguish configuration validation from a running container. Stop only processes started for this task.

### Compare independent evidence

Use the following expectations for a fresh seed only. Derive them independently and investigate discrepancies. Never hard-code them into the interface or relax a test to make it pass.

1. **Research model.** Reconcile all ten drafts, mappings, diagrams, supporting references, review proposals and blind cases. Check 6 components, 5 flow groups, 4 boundaries and 5 assets. Verify 66 documented cells with 29 linked, 22 “No separate threat” and 15 endpoint-only N/A. Check F5 / Spoofing specifically. Expect 0/66 human decisions, 0/9 scope decisions, 0/10 threat reviews, 0/17 cited uses checked, 0/10 pairs and 0/20 submissions. Distinguish the 17 register entries from 17 evidence uses across R1, R3, R8 and P1. Add one valid synthetic use of an existing source and verify the denominator becomes 18 while the register stays at 17. Flag unsupported claims or missing locators without signing them off.
2. **Catalogue and scoring.** C3 + Tampering must return only T-02 in the UI, API and downloaded CSV. Verify F2 × I4 = 8 High. Test all 16 matrix positions, the highest of five impact dimensions, and sorting by score descending, impact descending, then ID ascending with unscored cases last. Confidence must never affect rank. Test every filter, rapid changes, empty results, reset, adding and editing records, repeatable evidence and mitigation rows, cancellation, invalid inputs, stale revisions and persistence after restart. Dashboard totals must ignore catalogue filters.
3. **Independent review.** On disposable data use two isolated browser profiles. Verify a locked first rating, hidden peer results until both submit through the normal workflow, duplicate rejection, separate agreement percentages, consensus and escalation. Edit a rated threat. Confirm affected reviews reopen, the old pair leaves the current counts and history survives in the evaluation export. Keep the trust-based role selector and export limitations explicit.
4. **API and files.** Compare documented routes with the server and UI. Exercise local validation, error responses, same-origin rules and safe rendering using synthetic fixtures. Parse actual CSV and JSON downloads, including Unicode, quoting and nested fields. Open the downloaded SQLite copy, run `PRAGMA integrity_check` and compare records. Confirm importer preservation and repeatability using the isolated review-pack tests.
5. **Offline.** Change the generator's presentation at its source. Verify the existing viewers contain only distributable draft data before replacing either. Build once from `--seed`, check the payload and use the same verified file for `web/backup.html` and `review_pack/assets/offline-viewer.html`. Preserve any customized snapshots and report a conflict. With the server stopped, open each via `file://`, check both diagrams, 66 assessments, filters, T-02 CSV, print and absence of individual ratings. Keep both files self-contained and read-only.

### Inspect the actual interface

- Capture all nine routes before and after at 1440 × 900 and 390 × 844. Also exercise 1366 × 768, 768 × 1024, 320 × 640 and 200% zoom. Check direct links, reload, browser history, skip link, focus order, touch, menu, dialogs, printing, loading, errors, empty states, long values and disabled controls. Exercise both diagram views and every download. Check for console errors, failed assets and unintended external requests.
- Require readable content without page-wide horizontal scrolling. Keep necessary overflow local to wide tables, drawings or code. Never hide overflow to mask a defect. Measure rendered contrast on actual surfaces, including selected rows. Target 4.5:1 for normal text and 3:1 for large text, focus and essential control edges. Keep labels visible, controls comfortably tappable, focus unobscured and dialog actions reachable with the keyboard. Test Escape and focus return.
- Review screenshots at actual size. On a fresh workspace, can a reader see why 66 documented decisions still mean zero human reviews? Can they explain why T-02 is High with Low confidence? Can they trace both F5 branches? Can a phone user find all nine destinations? Record the friction found, refine the design and capture the revised result.

## 5. Require all four agents to cross-check

Each agent writes initial findings independently before reading the others' verdicts. Integrate changes and identify one candidate by revision plus a digest of changed files, including new files. Review that exact candidate in three reciprocal rounds.

| Round | First pair | Second pair |
|---|---|---|
| 1 | A ↔ B | C ↔ D |
| 2 | A ↔ C | B ↔ D |
| 3 | A ↔ D | B ↔ C |

In each pair, both agents inspect the other's changes and reproduce their key claims independently. A checks hierarchy and legibility, B checks interaction and state, C checks meaning and data integrity, D checks browser behavior and reproducibility. Every agent must personally walk through Dashboard → C3 + Tampering → T-02 → CSV, both Architecture views and F5 / Spoofing. Every work area gets one owner and three peer verdicts.

Keep a shared table with one row per requirement or defect. Record owner, route or file, steps, expected and actual result, severity, evidence path, fix and separate A/B/C/D verdicts. Use PASS, FAIL, BLOCKED or NOT RUN. Resolve disagreements with a fresh reproduction. Owners fix, original reviewers retest, and all four recheck affected areas on the final candidate. Invalidate outdated approvals. Never infer a pass from silence, old reports, source inspection alone or another agent's summary.

## 6. Hand back one result

Return a concise verdict, the local code changes, changed-file list, before/after screenshots, commands with actual counts, the review table and remaining risks. Include paths to the evidence outside the shipping app. State which issues predated the redesign and which require a person. Keep participant testing, student ratings, source sign-off and live NTN measurements separate from software verification.

Use **READY FOR HUMAN REVIEW** only if all four agents independently approve the final candidate, required checks pass and no critical or major defect remains. Otherwise use **NEEDS WORK** with the exact failed or unavailable checks and their impact. Finish every unblocked task before reporting.
