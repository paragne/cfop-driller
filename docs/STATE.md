# State

Updated: 2026-11-02 (undo)

## Current task
Task 5 (favorites). Not started.

## Tasks (owner request 2026-11-01, one per session, in order)
1. OLL from docs/oll.csv. Done, owner confirmed in browser.
2. Status banner closes after 10 s, on page change, or via an x button. Done, owner confirmed in browser.
3. Card menu: divider, then a 2D/3D section at the bottom. Done, owner confirmed in browser.
4. Undo in every mode, rolling back the recorded SRS grade. Done, owner confirmed in browser.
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
- Setup, audit, OLL names, hints, legend, PRODUCT.md, DESIGN.md, UI fixes, cleanup (2026-10-15 to 10-23). Owner confirmed.
- Squeegee swap (0a743d7) and Stairs swap (1005f61), 2026-10-25. Ids unchanged. Owner confirmed.
- OLL from docs/oll.csv (2026-11-01), ecda31c plus faae405. Owner confirmed in browser.
- Status banner (2026-11-01), 049b57b. Owner confirmed in browser.
- Card menu 2D/3D (2026-11-01), cb099c5. Owner confirmed in browser.
- Undo (2026-11-02), 200c7ff (main.ts room: toggleStar, shownCase moved to lib) and 6d06f74. src/lib/undo.ts wraps press() via act(); u key and a topbar Undo button in Learn, Drill, Verify, Cross. Owner confirmed in browser. npm run check exit 0, 7598 tests.

## Next (owner)
- README. Owner writes it. Credit CubeHead.
- Push main to origin. Pushing deploys production.

## Open decisions
None.

## Candidate tasks (only if the owner asks)
- A bare-page click with the card menu open closes both the menu and the gallery case. Small bug fix, one session.

## Known issues
- main.ts is at 195 lines (limit 200). Task 5 and later will likely need more wiring moved out first.
- Undo history is in memory only; a reload, going home, Restart or import clears it.
- chooseAlt and chooseCross do not update undo's mark, so undoing past them drops the alternate picked.
- Disabled topbar Undo may still change its border on hover (.topbar button:hover).
- "Could not wipe this browser's storage." is a notice, so it closes after 10 s like the other Clear feedback.
- A successful save still clears any banner (persist calls status.show(null)).
- Gallery tooltip does not appear on touch devices by design.
- Save files from before per-mode sets migrate with empty Drill, Verify and Gallery sets.
- Owner's existing notes keep the old hint text until cleared and reloaded. This includes the oll.csv formulas.
- No OLL or PLL alg rotates the cube any more, so Verify's regrip runs only in tests until task 9 allows user algs.
- docs/oll-mapping.md table is out of date for OLL 1-20 and 28-57 (note at the top says so).
- Code identifiers still say note/notes. Only UI copy says hint.
- run-cfop-driller driver.mjs fails on this devbox (vite reachability check), so no screenshots.
- impeccable detect: no primary findings, 9 advisory (font sizes off the DESIGN.md ramp). Not rerun this session.
- Tests that start Cross need a seeded random; a constant random never finishes the scramble and hangs vitest.
- Install with npm ci only.
- references/ is gitignored. It exists on this devbox and holds the two 3D reference photos.
- Local main is ahead of origin by this session's commits. git push fails on the devbox: no GitHub credentials.
