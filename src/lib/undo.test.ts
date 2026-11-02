import { describe, expect, it } from "vitest";
import { ALL_CASES } from "../data/algorithms.ts";
import type { Case } from "../data/algorithms.ts";
import type { Mode } from "./prefs.ts";
import type { Progress } from "./progress.ts";
import { setNote } from "./progress-edit.ts";
import { cardView, crossView, verifyView } from "./screen.ts";
import type { Action, Screen } from "./screen.ts";
import { seededRandom } from "./seeded-random.fixture.ts";
import { card, mk, NOW, picked } from "./session.fixture.ts";
import { act, canUndo, NO_HISTORY } from "./undo.ts";
import type { History } from "./undo.ts";

type State = { screen: Screen; progress: Progress; history: History };

const CASES = ["a", "b", "c", "d"].map((id) => mk(id));
// Cross's scramble needs varied draws: a constant one never finishes it.
const random = seededRandom(9);

const run = (state: State, actions: Action[], now = NOW, cases: readonly Case[] = CASES): State =>
  actions.reduce((s, action) => act(s.screen, s.history, action, { progress: s.progress, cases, now, random }), state);

const progress = (mode: Mode, cards: Progress["cards"] = {}): Progress => {
  const base = picked();
  const sets = { ...base.prefs.sets, verify: ["Full OLL" as const] };
  return { ...base, cards, prefs: { ...base.prefs, mode, sets, skipLearnIntro: true, skipDrillIntro: true, skipVerifyIntro: true } };
};

// Started from home with Start, as the app does.
const begin = (p: Progress, cases: readonly Case[] = CASES): State => run({ screen: { kind: "home" }, progress: p, history: NO_HISTORY }, ["reveal"], NOW, cases);

const shown = (s: State): string | undefined => cardView(s.screen)?.c.id;

describe("undo in Learn", () => {
  it("takes back a first grade, removing the new card", () => {
    const start = begin(progress("learn"));
    const graded = run(start, ["reveal", "know"]);
    expect(Object.keys(graded.progress.cards)).toHaveLength(1);
    const undone = run(graded, ["undo"]);
    expect(undone.progress.cards).toEqual({});
    expect(undone.screen).toEqual(start.screen);
  });

  it("restores a failed card's interval and ease exactly", () => {
    const old = card();
    const start = begin(progress("learn", Object.fromEntries(CASES.map((c) => [c.id, old]))));
    const failed = run(start, ["dontKnow"]);
    expect(failed.progress.cards[shown(start) ?? ""]).not.toEqual(old);
    expect(run(failed, ["undo"]).progress.cards[shown(start) ?? ""]).toBe(old);
  });

  it("takes back the retry a failure queued", () => {
    const start = begin(progress("learn"));
    const undone = run(start, ["dontKnow", "undo"]);
    expect(undone.screen).toEqual(start.screen);
  });

  it("steps back over several grades, one at a time", () => {
    const start = begin(progress("learn"));
    const once = run(start, ["know", "know"]);
    const back = run(once, ["undo"]);
    expect(Object.keys(back.progress.cards)).toHaveLength(1);
    expect(run(back, ["undo"]).screen).toEqual(start.screen);
  });

  it("returns from the summary to the last card", () => {
    const start = begin(progress("learn"));
    const done = run(start, CASES.map(() => "know"));
    expect(cardView(done.screen)).toBeNull();
    expect(cardView(run(done, ["undo"]).screen)).not.toBeNull();
  });

  it("does not count a reveal as something to undo", () => {
    expect(canUndo(run(begin(progress("learn")), ["reveal", "reveal"]).history)).toBe(false);
  });

  it("keeps a note written after the grade", () => {
    const graded = run(begin(progress("learn")), ["know"]);
    const noted = { ...graded, progress: setNote(graded.progress, "a", "mine") };
    expect(run(noted, ["undo"]).progress.notes).toEqual({ a: "mine" });
  });
});

describe("undo in Drill", () => {
  it("returns to the previous card unrevealed, drops its time, and restarts its clock", () => {
    const start = begin(progress("drill"));
    const moved = run(start, ["reveal", "next"]);
    expect(Object.keys(moved.progress.drillStats)).toHaveLength(1);
    const undone = run(moved, ["undo"], NOW + 5000);
    expect(shown(undone)).toBe(shown(start));
    expect(cardView(undone.screen)?.revealed).toBe(false);
    expect(undone.progress.drillStats).toEqual({});
    expect(undone.screen.kind === "drill" && undone.screen.startedAt).toBe(NOW + 5000);
  });

  it("holds 20 steps", () => {
    const deep = run(begin(progress("drill")), Array<Action>(25).fill("next"));
    const undone = run(deep, Array<Action>(20).fill("undo"));
    expect(canUndo(undone.history)).toBe(false);
    expect(run(undone, ["undo"]).screen).toBe(undone.screen);
  });
});

describe("undo in Verify", () => {
  it("takes back a Check and the time it recorded", () => {
    const attempt = run(begin(progress("verify"), ALL_CASES), [], NOW, ALL_CASES);
    expect(verifyView(attempt.screen)?.phase).toBe("attempt");
    const checked = run(attempt, ["reveal"], NOW, ALL_CASES);
    expect(Object.keys(checked.progress.verifyStats)).toHaveLength(1);
    const undone = run(checked, ["undo"], NOW, ALL_CASES);
    expect(verifyView(undone.screen)?.phase).toBe("attempt");
    expect(undone.progress.verifyStats).toEqual({});
  });
});

describe("undo in Cross", () => {
  it("returns to the previous scramble", () => {
    const start = begin(progress("cross"));
    const undone = run(start, ["reveal", "next", "undo"]);
    expect(crossView(undone.screen)).toEqual(crossView(start.screen));
  });
});

describe("undo with nothing to undo", () => {
  it("changes nothing on a fresh start", () => {
    const start = begin(progress("learn"));
    const undone = run(start, ["undo"]);
    expect(undone.screen).toBe(start.screen);
    expect(undone.progress).toBe(start.progress);
  });

  it("forgets the last mode once another starts", () => {
    const learnt = run(begin(progress("learn")), ["know"]);
    const drilling = run({ ...learnt, screen: { kind: "home" }, progress: progress("drill") }, ["reveal"]);
    expect(canUndo(drilling.history)).toBe(false);
  });
});
