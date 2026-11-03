import { describe, expect, it } from "vitest";
import { ALL_CASES } from "../data/algorithms.ts";
import { defaultProgress, mergeProgress, parseProgress, serialize } from "./progress.ts";
import type { Prefs } from "./prefs.ts";
import type { Progress } from "./progress.ts";
import { setMode, toggleFavorite, toggleFavoritesOnly } from "./progress-edit.ts";
import { start } from "./screen.ts";
import { canStart, favoriteCount, modeCases } from "./selection.ts";
import { mk } from "./session.fixture.ts";

const [A, B, C] = ALL_CASES.map((c) => c.id);
const NOW = 1_800_000_000_000;

const blob = (over: Record<string, unknown> = {}) =>
  JSON.stringify({ version: 2, updatedAt: NOW, prefs: {}, cards: {}, notes: {}, ...over });
const parse = (text: string) => parseProgress(text, ALL_CASES);

describe("stored favorites", () => {
  it("round-trip, and a blob without the key reads as none", () => {
    const back = parse(serialize({ ...defaultProgress(), favorites: [B, A] }, NOW));
    expect(back.ok && back.progress.favorites).toEqual([B, A]);
    const bare = parse(blob());
    expect(bare.ok && bare.progress.favorites).toEqual([]);
  });

  it("drop unknown ids, counted, and keep a repeat once", () => {
    const result = parse(blob({ favorites: [A, "gone", A, B] }));
    expect(result.ok && result.progress.favorites).toEqual([A, B]);
    expect(result.ok && result.dropped).toBe(1);
  });

  it.each([
    ["an object", { [A]: true }],
    ["a number in the list", [A, 3]],
  ])("reject %s", (_name, favorites) => {
    expect(parse(blob({ favorites })).ok).toBe(false);
  });

  it("reject a Favorites only that is not true or false", () => {
    expect(parse(blob({ prefs: { favoritesOnly: { drill: "yes" } } })).ok).toBe(false);
  });

  it("merge as the union of both sides, local order first", () => {
    const local = { ...defaultProgress(), favorites: [A, B] };
    const imported = { ...defaultProgress(), favorites: [C, A] };
    expect(mergeProgress(local, imported).favorites).toEqual([A, B, C]);
  });
});

describe("toggleFavorite and toggleFavoritesOnly", () => {
  it("adds a case, and toggling it again removes it", () => {
    const once = toggleFavorite(defaultProgress(), A);
    expect(once.favorites).toEqual([A]);
    expect(toggleFavorite(once, A).favorites).toEqual([]);
  });

  it("switches Favorites only for the current mode alone", () => {
    const next = toggleFavoritesOnly(setMode(defaultProgress(), "verify")).prefs.favoritesOnly;
    expect(next).toEqual({ learn: false, drill: false, verify: true, gallery: false });
  });

  it("throws in Cross, which has no cases", () => {
    expect(() => toggleFavoritesOnly(setMode(defaultProgress(), "cross"))).toThrow();
  });
});

describe("modeCases and canStart", () => {
  const cases = [mk("one", ["Full OLL"]), mk("two", ["Full OLL"]), mk("three", ["Full OLL"]), mk("pll", ["Full PLL"])];
  const progress = (favorites: string[], favoritesOnly: boolean): Progress => {
    const base = defaultProgress();
    const sets: Prefs["sets"] = { learn: ["Full OLL"], drill: ["Full OLL"], verify: ["Full OLL"], gallery: ["Full OLL"] };
    const only = { learn: favoritesOnly, drill: favoritesOnly, verify: favoritesOnly, gallery: favoritesOnly };
    return { ...base, favorites, prefs: { ...base.prefs, sets, favoritesOnly: only } };
  };
  const ids = (p: Progress) => modeCases(cases, p, "drill").map((c) => c.id);

  it("draws every case in the chosen sets while Favorites only is off", () => {
    expect(ids(progress(["three"], false))).toEqual(["one", "two", "three"]);
  });

  it("narrows to favorites in the chosen sets, in reading order", () => {
    expect(ids(progress(["pll", "three", "one"], true))).toEqual(["one", "three"]);
  });

  it("counts the favorites in the chosen sets whether Favorites only is on or not", () => {
    expect(favoriteCount(cases, progress(["pll", "three", "one"], false), "drill")).toBe(2);
    expect(favoriteCount(cases, progress(["pll", "three", "one"], true), "drill")).toBe(2);
  });

  it("needs one favorite for Learn and Gallery, two for Drill and Verify", () => {
    const one = progress(["two"], true);
    expect([canStart(cases, one, "learn"), canStart(cases, one, "gallery")]).toEqual([true, true]);
    expect([canStart(cases, one, "drill"), canStart(cases, one, "verify")]).toEqual([false, false]);
    expect(canStart(cases, progress(["one", "two"], true), "drill")).toBe(true);
  });

  it("start falls back to home when an unfavorite left too few", () => {
    const ctx = { progress: progress(["two"], true), cases, now: NOW, random: Math.random };
    expect(start("verify", ctx)).toEqual({ kind: "home" });
    expect(start("drill", ctx)).toEqual({ kind: "home" });
  });
});
