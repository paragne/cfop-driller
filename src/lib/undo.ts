import type { Progress } from "./progress.ts";
import { press } from "./screen.ts";
import type { Action, Context, Screen } from "./screen.ts";
import { current } from "./session.ts";

// One Learn session's worth of cards.
const DEPTH = 20;

// What a step can change. Notes, stars and prefs are left out, so undoing a
// grade never takes back a hint or a setting changed after it.
type Snapshot = Pick<Progress, "cards" | "drillStats" | "verifyStats"> & { screen: Screen };

// `mark` is where the current step began: the card as it came up, before any
// reveal. Undo returns there, so a Drill time recorded on reveal goes with
// that card's Next. Null until a mode starts through a press.
export type History = { past: readonly Snapshot[]; mark: Snapshot | null };

export const NO_HISTORY: History = { past: [], mark: null };

export const canUndo = (history: History): boolean => history.past.length > 0;

const snapshot = (screen: Screen, { cards, drillStats, verifyStats }: Progress): Snapshot => ({ screen, cards, drillStats, verifyStats });

// A step moves on to another card, or in Verify to its next phase. A reveal
// toggle is not one: it is part of the card it shows.
function isStep(before: Screen, action: Action, after: Screen): boolean {
  if (before.kind !== after.kind) return false;
  if (before.kind === "learn") return current(before.session) !== null && (action === "know" || action === "dontKnow");
  if (before.kind === "drill" || before.kind === "cross") return action === "next" || action === "know";
  return before.kind === "verify" && before.verify.phase !== "ready" && after !== before;
}

// A new mode, a new Learn session after the summary, or Verify past its
// instructions: nothing before it is this run's to undo.
function isStart(before: Screen, after: Screen): boolean {
  if (before.kind !== after.kind) return true;
  if (after === before) return false;
  return (before.kind === "learn" && current(before.session) === null) || (before.kind === "verify" && before.verify.phase === "ready");
}

// Timing restarts on the restored card: the time spent away from it, and on
// undoing, is not time spent on it.
function restore({ screen, ...stats }: Snapshot, progress: Progress, now: number): { screen: Screen; progress: Progress } {
  const restarted = screen.kind === "drill" || screen.kind === "verify" ? { ...screen, startedAt: now } : screen;
  return { screen: restarted, progress: { ...progress, ...stats } };
}

export function act(
  screen: Screen,
  history: History,
  action: Action,
  ctx: Context,
): { screen: Screen; progress: Progress; history: History } {
  if (action === "undo") {
    const last = history.past.at(-1);
    if (last === undefined) return { screen, progress: ctx.progress, history };
    return { ...restore(last, ctx.progress, ctx.now), history: { past: history.past.slice(0, -1), mark: last } };
  }
  const next = press(screen, action, ctx);
  const mark = snapshot(next.screen, next.progress);
  if (isStep(screen, action, next.screen)) {
    const left = history.mark ?? snapshot(screen, ctx.progress);
    return { ...next, history: { past: [...history.past, left].slice(-DEPTH), mark } };
  }
  return { ...next, history: isStart(screen, next.screen) ? { past: [], mark } : history };
}
