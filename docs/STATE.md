# State

Updated: 2026-11-01 (OLL from docs/oll.csv)

## Current task
Task 1 (OLL from docs/oll.csv) is committed, waiting for the owner to check it in the browser. Then task 2.

## Tasks (owner request 2026-11-01, one per session, in order)
1. OLL from docs/oll.csv. Done, commit ecda31c plus the oll-29/52 AUF follow-up. Owner confirmed in browser except oll-29/52, awaiting recheck.
2. Status banner (after Load/Clear) closes after 10 s, on page change, or via an x button.
3. Card menu: divider, then a 2D/3D section at the bottom. Mutually exclusive buttons, 2D on by default.
4. Undo in every mode. Must also roll back the SRS grade that was recorded.
5. Favorites: hollow/solid star right of the case name, plus a "Favorites only" toggle per mode.
6. Custom sets: gallery-style chooser (tap to select, Google Photos style). Whole groups, sub-groups, or single cases.
7. Notepad replaces the legend: notepad icon, blank by default, plain text with **bold**, *italic*, newlines, rendered as DOM nodes. "Load My Hints" becomes "Load my Config" (tooltip "load the app creator's config"); the config fills hints and the notepad. Owner notepad text is the current legend unless the owner says otherwise.
8. User edits, part 1: case names and category names. Saved per case, included in export.
9. User edits, part 2: algorithms and diagram rotation. Reject an alg that does not solve its case. Included in export.
10. 3D curvature from references/speed-cube-3d-model-meshing.jpg.
11. 3D white core in all three cubes.
12. 3D sticker sizes and gaps from references/stickered-speed-cube.jpg.
13. Candidate, only if the owner asks: per-case timing in Drill (reveal to done, best and average per case).

## Done
- Setup and audit (2026-10-15 to 10-18): devbox, CI workflow (not yet run on GitHub), the project notes Layout.
- OLL (2026-10-20 to 10-22): CubeHead names on 57 Full OLL cases, one alg each. Owner hints on Full OLL and PLL (docs/hints.md), loaded into notes via Load My Hints.
- Legend, PRODUCT.md, DESIGN.md, card cleanup, toggles menu (2026-10-22 to 10-23).
- UI fixes (2026-10-23), commits 8ca8c9c..cd092ae. Owner confirmed in browser.
- Cleanup (2026-10-23): dev dependencies pinned to the lockfile, DECISIONS.md line 13 split, CSS exempt from the 200-line rule. Open decisions closed (see DECISIONS.md 2026-10-23). Unchecked browser items accepted as is by the owner.
- Squeegee swap (2026-10-25), commit 0a743d7: oll-16 is now Squeegee, oll-15 is Anti-Squeegee. The oll-15 hint now references ~Squeegee*~. Same swap in docs/hints.md and docs/oll-mapping.md. Ids unchanged. Owner confirmed in browser. npm run check exit 0, 7580 tests.
- Stairs swap (2026-10-25), commit 1005f61: oll-11 is now Upstairs, oll-12 is Downstairs. Hints unchanged (neither names the other). Same swap in docs/hints.md and docs/oll-mapping.md (rows 45-46 and the algs[0] note). Ids unchanged. Owner confirmed in browser. npm run check exit 0, 7580 tests.
- OLL from docs/oll.csv (2026-11-01), commit ecda31c: names, algs and formulas (as hints) for OLL 1-20 and 28-57 copied exactly. 21-27 unchanged. Ids unchanged. Follow-up commit: the owner dropped the leading U' (oll-29) and U (oll-52) from the CSV, so both diagrams start in the solving orientation with no AUF. The verify.test.ts regrip fixture moved from oll-29 to f2l-adv-edge-up-2, owner approved. npm run check exit 0, 7580 tests.

## Next (owner)
- README. Owner writes it. Credit CubeHead.
- Push main to origin. Pushing deploys production.

## Open decisions
None.

## Candidate tasks (only if the owner asks)
- A bare-page click with the card menu open closes both the menu and the gallery case. Small bug fix, one session.

## Known issues
- main.ts is at 198 lines. render and bindKeys lines are about 150 chars.
- Gallery tooltip does not appear on touch devices by design.
- Save files from before per-mode sets migrate with empty Drill, Verify and Gallery sets.
- Owner's existing notes keep the old hint text until cleared and reloaded. This now includes the oll.csv formulas.
- No OLL or PLL alg rotates the cube any more, so Verify's regrip runs only in tests until task 9 allows user algs.
- docs/oll-mapping.md table is out of date for OLL 1-20 and 28-57 (note at the top says so).
- Code identifiers still say note/notes. Only UI copy says hint.
- run-cfop-driller driver.mjs fails on this devbox (vite reachability check), so no screenshots.
- impeccable detect: no primary findings, 9 advisory (font sizes off the DESIGN.md ramp).
- Install with npm ci only.
- references/ is gitignored. It exists on this devbox and holds the two 3D reference photos.
- Local main is ahead of origin by the commits from this session. git push fails on the devbox: no GitHub credentials.
