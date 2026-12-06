/**
 * Minimal Mapbox Vector Tile reader for POINT features only (used by extract-tiles.ts to
 * report OSM positions). Spec: https://github.com/mapbox/vector-tile-spec (v2).
 */

class Reader {
  pos = 0;
  buf: Uint8Array;
  constructor(buf: Uint8Array) {
    this.buf = buf;
  }
  get done() {
    return this.pos >= this.buf.length;
  }
  varint(): number {
    let result = 0;
    let shift = 0;
    for (;;) {
      const b = this.buf[this.pos++];
      result += (b & 0x7f) * 2 ** shift;
      if (b < 0x80) return result;
      shift += 7;
    }
  }
  bytes(): Uint8Array {
    const len = this.varint();
    const out = this.buf.subarray(this.pos, this.pos + len);
    this.pos += len;
    return out;
  }
  skip(wire: number) {
    if (wire === 0) this.varint();
    else if (wire === 1) this.pos += 8;
    else if (wire === 2) {
      const len = this.varint(); // read first: `pos += varint()` would use the old pos
      this.pos += len;
    }
    else if (wire === 5) this.pos += 4;
    else throw new Error(`unknown wire type ${wire}`);
  }
}

const text = new TextDecoder();
const zigzag = (n: number) => (n % 2 === 1 ? -(n + 1) / 2 : n / 2);

function decodeValue(buf: Uint8Array): unknown {
  const r = new Reader(buf);
  let v: unknown = null;
  while (!r.done) {
    const tag = r.varint();
    const field = tag >> 3;
    const wire = tag & 7;
    if (field === 1) v = text.decode(r.bytes());
    else if (field === 2) {
      v = new DataView(buf.buffer, buf.byteOffset + r.pos, 4).getFloat32(0, true);
      r.pos += 4;
    } else if (field === 3) {
      v = new DataView(buf.buffer, buf.byteOffset + r.pos, 8).getFloat64(0, true);
      r.pos += 8;
    } else if (field === 4 || field === 5) v = r.varint();
    else if (field === 6) v = zigzag(r.varint());
    else if (field === 7) v = r.varint() === 1;
    else r.skip(wire);
  }
  return v;
}

export type DecodedPoint = { layer: string; props: Record<string, unknown>; lat: number; lng: number };

export function decodePoints(tile: Uint8Array, at: { z: number; x: number; y: number }, layers: string[]): DecodedPoint[] {
  const out: DecodedPoint[] = [];
  const r = new Reader(tile);
  while (!r.done) {
    const tag = r.varint();
    if (tag >> 3 !== 3) {
      r.skip(tag & 7);
      continue;
    }
    const lr = new Reader(r.bytes());
    let name = "";
    let extent = 4096;
    const keys: string[] = [];
    const values: unknown[] = [];
    const features: Uint8Array[] = [];
    while (!lr.done) {
      const t = lr.varint();
      const f = t >> 3;
      if (f === 1) name = text.decode(lr.bytes());
      else if (f === 2) features.push(lr.bytes());
      else if (f === 3) keys.push(text.decode(lr.bytes()));
      else if (f === 4) values.push(decodeValue(lr.bytes()));
      else if (f === 5) extent = lr.varint();
      else lr.skip(t & 7);
    }
    if (!layers.includes(name)) continue;
    for (const fb of features) {
      const fr = new Reader(fb);
      let type = 0;
      let tags: number[] = [];
      let geom: number[] = [];
      while (!fr.done) {
        const t = fr.varint();
        const f = t >> 3;
        if (f === 2 || f === 4) {
          const pr = new Reader(fr.bytes());
          const arr: number[] = [];
          while (!pr.done) arr.push(pr.varint());
          if (f === 2) tags = arr;
          else geom = arr;
        } else if (f === 3) type = fr.varint();
        else fr.skip(t & 7);
      }
      if (type !== 1 || geom.length < 3) continue; // POINT, first MoveTo only
      const px = zigzag(geom[1]);
      const py = zigzag(geom[2]);
      const n = 2 ** at.z;
      const lng = ((at.x + px / extent) / n) * 360 - 180;
      const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * (at.y + py / extent)) / n))) * 180) / Math.PI;
      const props: Record<string, unknown> = {};
      for (let i = 0; i + 1 < tags.length; i += 2) props[keys[tags[i]]] = values[tags[i + 1]];
      out.push({ layer: name, props, lat, lng });
    }
  }
  return out;
}

/** Layer names and their `kind` values in a tile (for writing the map style). */
export function layerKinds(tile: Uint8Array): Record<string, string[]> {
  const out: Record<string, Set<string>> = {};
  const r = new Reader(tile);
  while (!r.done) {
    const tag = r.varint();
    if (tag >> 3 !== 3) {
      r.skip(tag & 7);
      continue;
    }
    const lr = new Reader(r.bytes());
    let name = "";
    const keys: string[] = [];
    const values: unknown[] = [];
    while (!lr.done) {
      const t = lr.varint();
      const f = t >> 3;
      if (f === 1) name = text.decode(lr.bytes());
      else if (f === 3) keys.push(text.decode(lr.bytes()));
      else if (f === 4) values.push(decodeValue(lr.bytes()));
      else lr.skip(t & 7);
    }
    out[name] ??= new Set();
    // Values are shared across keys; report those that look like kinds.
    if (keys.includes("kind")) for (const v of values) if (typeof v === "string" && /^[a-z_]+$/.test(v)) out[name].add(v);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v].slice(0, 40)]));
}
