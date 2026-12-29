# State

Updated: 2026-11-03 (OLL hint text, Verify Space and x)

## Current task
Task 6 (custom sets). Not started. Likely bigger than one session: split it in this file before writing code.

## Tasks (owner request 2026-11-01, one per session, in order)
1-5. Done, owner confirmed in browser (see Done).
5b. Hint key, bookmarks, Enter for Next (owner request 2026-11-03). Code done, awaiting owner check in browser.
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
- OLL, status banner, card menu 2D/3D (11-01), undo (11-02), favorites (11-03, 0c15bb6, 07df288). All owner confirmed.
- 5b (2026-11-03), not yet owner confirmed. 4ab7232: h toggles prefs.showNotes; Reveal shows the hint (showNotes || revealed, like names). 756cce5: favorites are "bookmarks" in UI copy only, MDI bookmark icon (outline off, filled on), key b. a77822e: h label on the Hints toggle; home "Bookmarked only" is an icon toggle, count in its tooltip. 4310abe: n always toggles names, Enter is Next in Drill and Cross, Next label "enter / num.". 84cfd18: Enter yields only to a :focus-visible control. npm run check exit 0, 7620 tests.
- 9609f17 (2026-11-03): hint text for OLL 29 WTF, 49 Squeezy, 50 Anti-Squeezy now matches docs/oll.csv. Data only, not yet owner checked.
- 569c1ef (2026-11-03): Verify Match is also Space (after Check), Mismatch is also x; 1, 2 and numpad unchanged. Not yet owner checked. npm run check exit 0, 7623 tests.

## Next (owner)
- Check 5b in the browser (see last session's handoff list) the three new OLL hints, and Verify's Space and x.
- README. Owner writes it. Credit CubeHead.
- Push main to origin. Pushing deploys production.
- Project notes Accessibility line: add h (hints), b (bookmark), and Verify's Space (Match) and x (Mismatch).

## Open decisions
None.

## Candidate tasks (only if the owner asks)
- A bare-page click with the card menu open closes both the menu and the gallery case. Small bug fix, one session.

## Known issues
- main.ts is at 199 lines and progress.ts at 200 (limit 200). Move wiring or parsing out before adding to either.
- Code identifiers and the progress.favorites save key still say favorite; only UI copy says bookmark. Same split as note/hint.
- The :focus-visible Enter rule has no unit test (needs real browser focus). Verified by hand only.
- A gallery card, and Drill with auto-reveal, always show the hint, since both count as revealed.
- Undo history is in memory only; a reload, going home, Restart or import clears it.
- chooseAlt and chooseCross do not update undo's mark, so undoing past them drops the alternate picked.
- Disabled topbar Undo may still change its border on hover (.topbar button:hover). "Could not wipe this browser's storage." is a notice, so it closes after 10 s like the other Clear feedback.
- A successful save still clears any banner (persist calls status.show(null)).
- x is global dontKnow, so in Learn x also grades "Don't know" (owner accepted). Space twice in Verify checks then matches.
- Gallery tooltip does not appear on touch devices by design. Gallery tiles do not mark bookmarks.
- Merge import takes the union of bookmarks, so an import can bring back one removed locally.
- Save files from before per-mode sets migrate with empty Drill, Verify and Gallery sets.
- Owner's existing notes keep the old hint text until cleared and reloaded. This includes the oll.csv formulas.
- No OLL or PLL alg rotates the cube any more, so Verify's regrip runs only in tests until task 9 allows user algs.
- docs/oll-mapping.md table is out of date for OLL 1-20 and 28-57 (note at the top says so).
- run-cfop-driller driver.mjs fails on this devbox (vite reachability check), so no screenshots.
- impeccable detect: no primary findings, 10 advisory (font sizes off the DESIGN.md ramp).
- Tests that start Cross need a seeded random; a constant random never finishes the scramble and hangs vitest. Install with npm ci only.
- references/ is gitignored. It exists on this devbox and holds the two 3D reference photos.
- Local main is ahead of origin. git push fails on the devbox: no GitHub credentials.
