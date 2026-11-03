import { reject } from "./blob.ts";

// A list, not a map: a favorite carries no value. Added after v2's first
// release, so a missing key reads as none. Unknown ids are counted as dropped,
// like every other section's, and a repeat is kept once.
export function readFavorites(value: unknown, known: ReadonlySet<string>): { favorites: string[]; dropped: number } {
  if (value === undefined) return { favorites: [], dropped: 0 };
  if (!Array.isArray(value)) return reject(`"favorites" must be a list`);
  const favorites = new Set<string>();
  let dropped = 0;
  for (const id of value) {
    if (typeof id !== "string") reject("favorites must be case ids");
    else if (known.has(id)) favorites.add(id);
    else dropped++;
  }
  return { favorites: [...favorites], dropped };
}
