/** Lists tile files of one build as "z/x/y", sorted by zoom, then x, then y, with their total size. */
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

export function listTiles(build: string): { tiles: string[]; bytes: number } {
  const root = join("public", "map-tiles", build);
  const tiles: string[] = [];
  let bytes = 0;
  const num = (a: string, b: string) => Number(a) - Number(b);
  for (const z of readdirSync(root).sort(num)) {
    for (const x of readdirSync(join(root, z)).sort(num)) {
      const ys = readdirSync(join(root, z, x))
        .filter((f) => f.endsWith(".pbf"))
        .map((f) => f.slice(0, -4))
        .sort(num);
      for (const y of ys) {
        tiles.push(`${z}/${x}/${y}`);
        bytes += statSync(join(root, z, x, `${y}.pbf`)).size;
      }
    }
  }
  return { tiles, bytes };
}
