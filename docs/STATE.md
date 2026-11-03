# State

Updated: 2026-11-03 (favorites)

## Current task
Task 6 (custom sets). Not started. Likely bigger than one session: split it in this file before writing code.

## Tasks (owner request 2026-11-01, one per session, in order)
1-5. Done, owner confirmed in browser (see Done).
6. Custom sets: gallery-style chooser (tap to select, Google Photos style). Whole groups, sub-groups, or single cases.
7. Notepad replaces the legend: notepad icon, blank by default, plain text with **bold**, *italic*, newlines, rendered as DOM nodes. "Load My Hints" becomes "Load my Config" (tooltip "load the app creator's config"); the config fills hints and the notepad. Owner notepad text is the current legend unless the owner says otherwise.
8. User edits, part 1: case names and category names. Saved per case, included in export.
9. User edits, part 2: algorithms and diagram rotation. Reject an alg that does not solve its case. Included in export.
10. 3D curvature from references/speed-cube-3d-model-meshing.jpg.
11. 3D white core in all three cubes.
12. 3D sticker sizes and gaps from references/stickered-speed-cube.jpg.
13. Candidate, only if the owner asks: per-case timing in Drill (reveal to done, best and average per case).

## Done
- Setup through cleanup (2026-10-15 to 10-23), Squeegee and Stairs swaps (10-25). Owner confirmed.
- OLL from docs/oll.csv (11-01), ecda31c, faae405. Status banner (11-01), 049b57b. Card menu 2D/3D (11-01), cb099c5. Undo (11-02), 200c7ff, 6d06f74. All owner confirmed.
- Favorites (2026-11-03), 4487d58 (data, filter) and 72e3c5d (UI). progress.favorites (case ids), prefs.favoritesOnly per set mode, modeCases/canStart/MIN_CASES in selection.ts. Heart right of the name in Learn, Drill, gallery card and Verify; f toggles it; home "Favorites only (N)" toggle with a reason line when Start is off. Owner confirmed in browser. npm run check exit 0, 7615 tests.

## Next (owner)
- README. Owner writes it. Credit CubeHead.
- Push main to origin. Pushing deploys production.
- Project notes Accessibility line does not list the f key yet (owner's file).

## Open decisions
None.

## Candidate tasks (only if the owner asks)
- A bare-page click with the card menu open closes both the menu and the gallery case. Small bug fix, one session.

## Known issues
- main.ts is at 199 lines and progress.ts at 200 (limit 200). Move wiring or parsing out before adding to either.
- Undo history is in memory only; a reload, going home, Restart or import clears it.
- chooseAlt and chooseCross do not update undo's mark, so undoing past them drops the alternate picked.
- Disabled topbar Undo may still change its border on hover (.topbar button:hover).
- "Could not wipe this browser's storage." is a notice, so it closes after 10 s like the other Clear feedback.
- A successful save still clears any banner (persist calls status.show(null)).
- Gallery tooltip does not appear on touch devices by design.
- Gallery tiles do not mark favorites; only the open card's heart does.
- Merge import takes the union of favorites, so an import can bring back one removed locally.
- Save files from before per-mode sets migrate with empty Drill, Verify and Gallery sets.
- Owner's existing notes keep the old hint text until cleared and reloaded. This includes the oll.csv formulas.
- No OLL or PLL alg rotates the cube any more, so Verify's regrip runs only in tests until task 9 allows user algs.
- docs/oll-mapping.md table is out of date for OLL 1-20 and 28-57 (note at the top says so).
- Code identifiers still say note/notes. Only UI copy says hint.
- run-cfop-driller driver.mjs fails on this devbox (vite reachability check), so no screenshots.
- impeccable detect: no primary findings, 11 advisory (font sizes off the DESIGN.md ramp; .favorite 1.25rem matches .alg-star).
- Tests that start Cross need a seeded random; a constant random never finishes the scramble and hangs vitest.
- Install with npm ci only.
- references/ is gitignored. It exists on this devbox and holds the two 3D reference photos.
- Local main is ahead of origin. git push fails on the devbox: no GitHub credentials.
