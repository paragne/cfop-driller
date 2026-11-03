# Decisions

Format: date | decision | reason. Append only.

2026-10-14 (backfill) | Vanilla DOM, no framework | Small UI, zero production dependencies
2026-10-14 (backfill) | Case images computed from solution alg plus mask | Picture cannot disagree with the algorithm; test suite proves every case
2026-10-14 (backfill) | Honor-code recall as the default mode | Main difference from existing trainers
2026-10-14 (backfill) | SM-2 scheduling with an in-session learning step | Failed cases return while the cube is in hand
2026-10-14 (backfill) | Single localStorage key, versioned JSON blob, export/import | No backend, 5MB+ capacity, no cookie overhead
2026-10-14 (backfill) | Case ids frozen, set membership as tags | Ids key stored progress; one SRS record per case
2026-10-14 (backfill) | Cloudflare Workers static assets, git-connected deploy | Static site, no credentials on devbox
2026-10-14 (backfill) | storage.ts is the only module touching localStorage | One place to audit persistence
2026-10-14 | Rename repo and product to CFOP Driller; keep localStorage keys and Worker name | Keys hold users' progress; Worker name is internal
2026-10-14 | Built-in teaching text goes in Case.hint, not user notes | User notes are storage-only and must not be overwritten
2026-10-14 | references/ is gitignored, third-party PDFs never committed | Source is another author's work
2026-10-15 | Stale tests were fixed by adding crossAllStickers to the expected prefs, not by changing code | New prefs must appear in the frozen-blob and key-list tests; old blobs read back with the default
2026-10-19 | Hint UI work moved ahead of UI tweaks; UI tweaks go last | Hints unblock the OLL batches
2026-10-20 | Case.hint is optional, shown before reveal, hidden by the Notes toggle, also shown in Verify | Same role as a note as a recall hook; an optional field needs no data edits; a shared toggle avoids a new pref and its test churn
2026-10-20 | OLL source is references/OLL in one month.pdf (CubeHead); all 57 cases map to existing ids, table in docs/oll-mapping.md | The file STATE named does not exist; ids are frozen, so the PDF maps onto them
2026-10-20 | PDF algs go in as alternates with any needed AUF prefix; no algs[0] changes | Keeps every picture and 3D start state users already know
2026-10-20 | oll-21 stays "H" (alias "Cross"); oll-57 stays "OLL 57" (alias "H") | Two cards must not share a name; 2-Look users know 21 as H
2026-10-20 | PDF names for OLL 3, 4, 29, 30 not used; those keep their numbers | Public UI copy; OLL 3 and 4 names reference a hate group
2026-10-20 | Case sections unchanged except "L Shapes" becomes "Knight Moves" | Sections are display only; current "L Shapes" clashes with the PDF's L-shapes
2026-10-21 | OLL hints are CubeHead's PDF notes verbatim, typos included | User's call; README credits CubeHead
2026-10-22 | Full OLL has one alg per case: the PDF top alg as algs[0], picture turned to match; all alternates removed. WTF uses the PDF y alg | Alternates were noise; the alg the user knows must work on the picture. Supersedes 2026-10-20 alternates entry
2026-10-22 | OLL takes PDF names: oll-21 Cross, oll-57 H, oll-29 WTF, oll-30 Anti-WTF; OLL 3 and 4 stay numbered | User uses these names. Supersedes the 2026-10-20 H and OLL 29/30 entries
2026-10-22 | Hints are owner-written (docs/oll-hints.md), replacing the verbatim CubeHead notes | Supersedes 2026-10-21
2026-10-22 | Hints merge into notes: owner hints ship as data, off by default, "Load My Hints" fills empty notes after confirmation | One feature instead of two; never overwrites what the user wrote. Supersedes 2026-10-14 hint/notes split and 2026-10-20 hint display
2026-10-22 | Pref toggles move to a hamburger menu with Blind and Guided presets | Fewer controls on the card
2026-10-22 | PLL gets owner hints too; all hints live in docs/hints.md | Same legend covers both sets
2026-10-22 | DESIGN.md merged, not replaced: the 9 existing rules kept, tokens extracted from style.css, North Star "The Flash Card", accent "Lavender Signal". Sidecar .impeccable/design.json committed | Code is the incumbent authority; the old rules still match it
2026-10-22 | Legend is a chip in the top bar tools, right of 3D, and closes only on its chip, Close or Escape, not on a click elsewhere | It is a reference kept open while drilling; Next is a click. Other panels keep click-elsewhere
2026-10-22 | Case hint shows on the right of the name row, before the note | Interim step toward merging hints into notes, which take that spot
2026-10-22 | In Verify, know (numpad . and 2) also triggers Check; numpad 0 still does | One key for Check then Match. Removing num0 for Check alone would need a new action
2026-10-22 | Legend drops the merge rule | Owner's second hint list writes merges explicitly with ∧
2026-10-22 | UI says "hint" for a note; the stored key stays `notes` | Saved files and exports keep loading without a migration
2026-10-22 | Load My Hints confirms in an in-place strip under the menu (Load, Cancel), like the import strip | Menu has no dialogs; one pattern for both confirmations
2026-10-22 | Reveal shows the name and meta line in Learn and Drill even when Names is off; the next card hides them again | Revealing answers the whole card. The Names pref is never changed
2026-10-22 | Card header is two boxes: name over meta line on the left, hint on the right (flashcard and Verify) | A long hint grew the shared row and pushed the meta line down
2026-10-22 | Meta line drops the group and reads "Card N" (Drill) or "Card N / total" (Learn), where Learn N is done + 1 | "Card 0 / 20" on the first card read wrong; a failed card keeps its number
2026-10-22 | One top-left menu button: data menu on home, card toggles menu on card screens (two panels, one trigger) | Task asked for a hamburger; a second button would crowd the left cell beside Back
2026-10-22 | Blind and Guided set Names, Hints, Auto-reveal, Hotkeys; they leave 3D and All stickers alone | Presets cover what a card shows, not how it is viewed
2026-10-22 | All stickers moves into the card menu, shown only in Cross | The toggle bar it lived in is gone
2026-10-23 | Meta line reads "Section · n/total", n counted among same group and section in stored order; "Group · " leads only when the mode's chosen sets mix groups. Gallery headings show the section alone | Owner: OLL/PLL/F2L appears only there; position is stable whatever the session drew
2026-10-23 | No "OLL n" names or aliases anywhere; oll-3 and oll-4 are "Dot P-T'" and "Dot P-T" | Owner decision; the PDF's names for 3 and 4 are unusable
2026-10-23 | Blind and Guided no longer touch Hotkeys; Hotkeys default off | Owner: hotkeys only on request
2026-10-23 | First visit: mode Drill, no sets chosen in any mode, Start disabled. Tests that start a mode use the picked() fixture | Owner: player picks what to practice; tests must not lean on defaults
2026-10-23 | Intro skip is a hollow grey button under Begin that saves the skip and begins (Learn, Drill, Verify); checkboxLabel removed | Owner preference; one click instead of check plus Begin
2026-10-23 | Gallery: Back is an arrow icon left of the menu; a click on bare page (body or html) closes an open case; 500ms hover or keyboard focus shows starred alg and the user's hint | Owner request; bare-page test avoids tracking every panel
2026-10-23 | Verify shows the shared meta line; "x matched" appears only after Mismatch. Verify.step and Drill.shown removed | They fed only the removed counters
2026-10-23 | Hint footnotes [*...] start on a new line in Case.hint; slice marks [:n] stay inline | Owner request; existing notes are not rewritten, owner reloads them
2026-10-23 | CSS is exempt from the 200-line rule; style.css stays one file | Product is finished; a split is churn with no user effect
2026-10-23 | CI does not gate production deploys for now | CI has never run on GitHub
2026-10-23 | Legend chip stays where it is | Owner approved the UI as is
2026-10-23 | contact-sheet.html keeps shipping in production builds | Harmless, no network requests; three-d.html is a feature
2026-10-23 | Em dash in the frozen fixture progress-v2.test.ts stays | Frozen fixture; the slop-check flag is accepted
2026-11-01 | docs/oll.csv is the final OLL list: names, algs and hints for OLL 1 to 20 and 28 to 57 copied exactly; 21 to 27 unchanged | Owner's final list. Supersedes the 2026-10-20, 10-22 and 10-23 OLL naming entries for those cases
2026-11-01 | No custom hotkeys | Six keys; a remap screen and conflict handling cost more than they give
2026-11-01 | Notepad stores plain text with a small markup subset, rendered as DOM nodes | Raw HTML from import files is an XSS path on a public site
2026-11-01 | No full-solve timer; per-case timing in Drill is candidate task 13 | The app drills cases, full-solve timers already exist
2026-11-01 | Reference photos live in references/, not docs/ | docs/ is tracked and the repo is public
2026-11-01 | Status banner has two kinds: show() stays until closed or a save works (save failures), notify() closes after 10 s or on leaving home (menu notices) | A save failure must stay visible; menu feedback is only about what just happened
2026-11-01 | Card menu 2D/3D is a radio pair at the bottom; pressing the active one does nothing; the whole section hides without WebGL2 | Two views of one card, not an on/off aid; a lone 2D button with no 3D would be noise
2026-11-02 | Undo lives in src/lib/undo.ts as act(), a wrapper around press(); press() throws on "undo" | Keeps the screen state machine free of history; history is a pure value main.ts threads through
2026-11-02 | Undo restores the screen plus cards, drillStats and verifyStats only, 20 steps deep, back to the card as first shown | Rolls back grades and times without taking back notes, stars or prefs changed since
2026-11-02 | One Undo button in the topbar, not one per card screen | One control for four modes, next to the other card tools
2026-11-03 | Favorites are a case-level heart stored as progress.favorites (id list), separate from progress.stars (preferred alg) | Two stars with different meanings on one card would read as one control
2026-11-03 | Every set mode draws its cases through selection.ts modeCases; canStart enforces MIN_CASES (Learn and Gallery 1, Drill and Verify 2), and start() falls back to home below it | One place applies Favorites only, and a Restart after an unfavorite cannot hit Drill's or Verify's two-case throw
2026-11-03 | The f key is not an Action and never passes through press() or undo | A favorite edits progress, not the screen, like an alg star
2026-11-03 | Merge import unions favorites | Nothing records an unfavorite, so there is no history to prefer one side by
2026-11-03 | h is an Action (toggleHints) handled in press() beside toggleNames; revealing a card shows its hint as it does its name | A display pref like names, so it follows the same path and the card menu stays in sync
2026-11-03 | Favorites are called bookmarks in the UI only; code identifiers and the progress.favorites save key keep the old name; the key is b | Renaming the save key would need a migration for every existing save and export
2026-11-03 | n always toggles names; Enter is Next while a Next button is on screen and yields only to a :focus-visible control | n meant two things in Drill, and a mouse-clicked button kept focus and took Enter away from Next
2026-11-03 | Space stays Reveal/Hide and is not also Next | Space as Next would take Hide away from the keyboard in Drill
