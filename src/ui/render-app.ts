import { ALL_CASES } from "../data/algorithms.ts";
import { cardMeta } from "../lib/card-meta.ts";
import { gallerySections } from "../lib/gallery.ts";
import { caseView, playView } from "../lib/play.ts";
import type { Progress } from "../lib/progress.ts";
import { cardView, crossView, introMode, resultText, verifyView } from "../lib/screen.ts";
import type { Screen } from "../lib/screen.ts";
import { canStart, favoriteCount, modeCases } from "../lib/selection.ts";
import { setStats } from "../lib/stats.ts";
import { drillPaceRows, verifyPaceRows } from "../lib/timed-stats.ts";
import type { createCross } from "./cross.ts";
import type { createFlashcard } from "./flashcard.ts";
import type { createGallery } from "./gallery.ts";
import type { createHelp } from "./help.ts";
import type { createHome } from "./home.ts";
import type { createIntro } from "./intro.ts";
import type { createMenu } from "./menu.ts";
import type { createStatus } from "./status.ts";
import type { createCardMenu } from "./card-menu.ts";
import type { createSummary } from "./summary.ts";
import { webgl2Available } from "./three-d/webgl-support.ts";
import type { createTopbar } from "./topbar.ts";
import type { createVerify } from "./verify.ts";

type Parts = {
  topbar: ReturnType<typeof createTopbar>;
  menu: ReturnType<typeof createMenu>;
  help: ReturnType<typeof createHelp>;
  home: ReturnType<typeof createHome>;
  intro: ReturnType<typeof createIntro>;
  cardMenu: ReturnType<typeof createCardMenu>;
  flashcard: ReturnType<typeof createFlashcard>;
  verify: ReturnType<typeof createVerify>;
  cross: ReturnType<typeof createCross>;
  summary: ReturnType<typeof createSummary>;
  gallery: ReturnType<typeof createGallery>;
  status: ReturnType<typeof createStatus>;
};

// Brings every part of the page in line with the state: which screen shows,
// and what each part on it says.
export function renderApp(
  { topbar, menu, help, home, intro, cardMenu, flashcard, verify, cross, summary, gallery, status }: Parts,
  progress: Progress,
  screen: Screen,
  undoable: boolean,
): void {
  const onHome = screen.kind === "home";
  const introFor = introMode(screen);
  home.element.hidden = !onHome;
  intro.element.hidden = introFor === null;
  const browsing = screen.kind === "gallery" ? screen : null;
  const onGrid = browsing !== null && browsing.open === null;
  const carding = !onHome && !onGrid && introFor === null;
  topbar.setTools(onHome || carding, onHome);
  // Menu notices only come from home, so leaving home is the page change
  // that ends them.
  if (!onHome) {
    menu.close();
    help.close();
    status.dismissNotice();
  }
  if (!carding) cardMenu.close();
  gallery.render(browsing && gallerySections(modeCases(ALL_CASES, progress, "gallery"), progress.prefs.sets.gallery), browsing?.open ?? null, progress);
  topbar.setBack(browsing !== null && !onGrid);
  topbar.setUndo(screen.kind === "learn" || screen.kind === "drill" || screen.kind === "verify" || screen.kind === "cross", undoable);
  const { mode } = progress.prefs;
  if (onHome) {
    home.render({
      mode,
      selected: mode === "cross" ? [] : progress.prefs.sets[mode],
      shuffle: progress.prefs.shuffle,
      rotation: progress.prefs.randomRotation,
      favoritesOnly: mode !== "cross" && progress.prefs.favoritesOnly[mode],
      favoriteCount: mode === "cross" ? 0 : favoriteCount(ALL_CASES, progress, mode),
      startable: mode === "cross" || canStart(ALL_CASES, progress, mode),
      stats: setStats(ALL_CASES, progress.cards, Date.now()),
      drillPace: drillPaceRows(ALL_CASES, progress.drillStats, progress.stars),
      verifyPace: verifyPaceRows(ALL_CASES, progress.verifyStats, progress.stars),
    });
  } else if (introFor !== null) {
    intro.render(introFor, progress.prefs.showHotkeys);
  }
  const view = cardView(screen);
  const verifying = verifyView(screen);
  const result = resultText(screen);
  const crossing = crossView(screen);
  cross.element.hidden = crossing === null;
  cross.render(crossing, progress.prefs);
  flashcard.element.hidden = view === null;
  verify.element.hidden = verifying === null;
  summary.element.hidden = result === null;
  if (view !== null) flashcard.render(view, progress, cardMeta(ALL_CASES, view.c, progress.prefs.sets[view.mode]));
  if (verifying !== null) verify.render(verifying, progress, cardMeta(ALL_CASES, verifying.current, progress.prefs.sets.verify));
  if (result !== null) summary.render(result);

  const available = webgl2Available();
  const shown = progress.prefs.threeD && available ? caseView(screen) : null;
  const playing = shown === null ? null : playView(screen, progress.stars);
  const onCard = view !== null || verifying !== null;
  topbar.setNotesAvailable(onCard);
  cardMenu.render(progress, available && onCard);
  flashcard.setPlay(view === null ? null : shown, playing, progress.prefs, progress.stars);
  verify.setPlay(verifying === null ? null : shown, playing, progress.prefs, progress.stars);
}
