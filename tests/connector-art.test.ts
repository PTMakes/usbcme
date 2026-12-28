import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connectorArt } from '../lib/connector-art/index.ts';
import { bounds, flatten, mirror, translate } from '../lib/connector-art/shapes.ts';
import type { ConnectorArt, Polygon } from '../lib/connector-art/types.ts';
import { crossBlocks, crossFits } from '../lib/connector-art/usb.ts';

type Point = readonly [number, number];
const EPS = 1e-6;

function segmentDistance([px, py]: Point, [ax, ay]: Point, [bx, by]: Point): number {
  const [dx, dy] = [bx - ax, by - ay];
  const len = dx * dx + dy * dy;
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

function contains(poly: readonly Point[], p: Point): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    if (segmentDistance(p, poly[i], poly[j]) < EPS) return true;
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Points every 0.05 mm along the outline, so edges are checked as well as corners. */
function trace(p: Polygon): Point[] {
  const pts = flatten(p);
  return pts.flatMap((a, i) => {
    const b = pts[(i + 1) % pts.length];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.05));
    return Array.from({ length: n }, (_, k): Point => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
  });
}

const within = (inner: Polygon, outer: Polygon) => {
  const o = flatten(outer);
  const i = flatten(inner);
  // The second half catches a wall of `outer` poking into `inner`.
  return trace(inner).every((p) => contains(o, p)) && !trace(outer).some((p) => contains(i, p) && !onEdge(i, p));
};
const onEdge = (poly: readonly Point[], p: Point) =>
  poly.some((a, i) => segmentDistance(p, a, poly[(i + 1) % poly.length]) < EPS);

/** Moves a plug-view polygon to where it sits in the receptacle view. */
const mated = (p: Polygon, art: ConnectorArt) => translate(mirror(p), 0, art.mateOffsetY ?? 0);

function fits(plugArt: ConnectorArt, receptacleArt: ConnectorArt): boolean {
  const plug = plugArt.plug!;
  const receptacle = receptacleArt.receptacle!;
  // Shelled plugs go inside the opening; block plugs go into the header's cavities.
  const entering = plug.solids ?? [plug.outline];
  const openings = receptacle.base === 'cavity' ? [receptacle.outline] : receptacle.cavities ?? [];
  return entering.every((s) => openings.some((o) => within(mated(s, plugArt), o)));
}

const entries = Object.entries(connectorArt);

for (const [id, art] of entries) {
  if (!art.plug || !art.receptacle) continue;
  if (!art.mating) test(`${id}: plug fits its receptacle`, () => assert.ok(fits(art, art)));

  test(`${id}: receptacle tongues fit the plug's cavities`, () => {
    for (const [i, solid] of (art.receptacle!.solids ?? []).entries()) {
      assert.ok(art.plug!.cavities!.some((c) => within(solid, mated(c, art))), `tongue ${i + 1}`);
    }
  });

  test(`${id}: mating pins line up`, () => {
    const byPin = new Map(art.receptacle!.contacts.map((c) => [c.pin, c]));
    for (const c of art.plug!.contacts) {
      const other = byPin.get(c.pin);
      if (other) {
        assert.ok(Math.abs(-c.x - other.x) < 0.01, `pin ${c.pin}: plug ${-c.x}, receptacle ${other.x}`);
        assert.ok(Math.abs(c.y + (art.mateOffsetY ?? 0) - other.y) < 0.7, `pin ${c.pin} is on the wrong row`);
        continue;
      }
      // Double-sided reversible plugs (e.g. Lightning R1–R8) carry a 180°-rotated mirror set on the opposite face.
      const flipped = c.pin.startsWith('R') ? byPin.get(`C${c.pin.slice(1)}`) : undefined;
      assert.ok(flipped, `receptacle has no pin ${c.pin}`);
      assert.ok(Math.abs(c.x - flipped.x) < 0.01, `pin ${c.pin} (180°): plug ${c.x}, receptacle ${flipped.x}`);
      assert.ok(Math.abs(-c.y + (art.mateOffsetY ?? 0) - flipped.y) < 0.7, `pin ${c.pin} (180°) is on the wrong row`);
    }
  });
}

for (const [p, r] of crossFits) {
  test(`${p} plug fits ${r} receptacle`, () => assert.ok(fits(connectorArt[p], connectorArt[r])));
}
for (const [p, r] of crossBlocks) {
  test(`${p} plug is kept out of ${r} receptacle`, () => assert.ok(!fits(connectorArt[p], connectorArt[r])));
}

test('contacts are uniquely numbered, inside the outline and never overlap', () => {
  for (const [id, art] of entries) {
    for (const view of [art.plug, art.receptacle]) {
      if (!view) continue;
      const where = `${id} ${view.label}`;
      assert.equal(new Set(view.contacts.map((c) => c.pin)).size, view.contacts.length, where);
      const b = bounds(view.outline);
      for (const c of view.contacts) {
        assert.ok(c.x - c.w / 2 >= b.x0 - 0.05 && c.x + c.w / 2 <= b.x1 + 0.05, `${where} pin ${c.pin} x`);
        assert.ok(c.y - c.h / 2 >= b.y0 - 0.1 && c.y + c.h / 2 <= b.y1 + 0.1, `${where} pin ${c.pin} y`);
        for (const d of view.contacts) {
          const overlap = Math.abs(c.x - d.x) < (c.w + d.w) / 2 - EPS && Math.abs(c.y - d.y) < (c.h + d.h) / 2 - EPS;
          assert.ok(c === d || !overlap, `${where} pins ${c.pin} and ${d.pin} overlap`);
        }
      }
    }
  }
});

test('contact counts match the specifications', () => {
  const counts: Record<string, [plug: number | undefined, receptacle: number | undefined]> = {
    'usb-type-a-2': [4, 4], 'usb-type-b-2': [4, 4], 'usb-type-a-3': [9, 9], 'usb-type-b-3': [9, 9],
    'usb-mini-a-2': [5, 5], 'usb-mini-ab-2': [undefined, 5], 'usb-mini-b-2': [5, 5],
    'usb-micro-a-2': [5, undefined], 'usb-micro-ab-2': [undefined, 5], 'usb-micro-b-2': [5, 5],
    'usb-micro-a-3': [10, undefined], 'usb-micro-ab-3': [undefined, 10], 'usb-micro-b-3': [10, 10],
    'usb-type-c': [22, 24], 'usb-type-c-usb2': [14, 16], 'usb-type-c-power-only': [9, 14],
    'mini-displayport': [20, 20], displayport: [20, 20], 'powered-usb': [8, 8],
    'motherboard-usb-type-e-header': [20, 20], 'motherboard-usb-type-e-key-b-header': [20, 20],
    'motherboard-usb-2-header': [9, 9], 'motherboard-usb-3-header': [19, 19],
    'usb-pogo-magnetic': [4, 4],
    'motorola-emu': [5, 5], 'tta-24-pin': [24, 24], 'samsung-24-pin': [24, 24],
    'palm-universal-connector': [16, 16], 'palm-multi-connector': [18, 18],
    'nokia-pop-port': [14, 14], 'apple-dock-30-pin': [30, 30],
    'nikon-uc-e6': [8, 8], 'olympus-12-pin': [12, 12],
    'sony-ericsson-fast-port': [12, 12], 'lg-18-pin': [18, 18],
    'samsung-18-pin': [18, 18], 'samsung-20-pin': [20, 20],
    'samsung-galaxy-tab-30-pin': [30, 30], 'htc-extusb': [11, 11],
    'samsung-11-pin-micro-usb': [11, 11], 'sony-multi-port': [15, 15],
    'apple-lightning': [16, 8], 'apple-smart-connector': [3, 3],
    'magsafe-1': [5, 5], 'magsafe-2': [5, 5], 'magsafe-3': [5, 5],
    'surface-connect': [40, 40], 'xbox-controller-port': [5, 5],
    'xbox-360-breakaway': [4, 4], 'esatap': [13, 13], 'pdmi': [30, 30],
    'supermhl': [32, 32], 'm12-usb': [4, 4], 'motherboard-usb-1-1-header': [10, 10],
    'gpmi-type-b': [0, 0], // No documented contact count; silhouette only.
  };
  for (const [id, [plug, receptacle]] of Object.entries(counts)) {
    assert.equal(connectorArt[id].plug?.contacts.length, plug, `${id} plug`);
    assert.equal(connectorArt[id].receptacle?.contacts.length, receptacle, `${id} receptacle`);
  }
});

test('the Type-C receptacle is the same when rotated 180°', () => {
  const { contacts } = connectorArt['usb-type-c'].receptacle!;
  const at = new Set(contacts.map((c) => `${c.x},${c.y}`));
  for (const c of contacts) assert.ok(at.has(`${-c.x + 0},${-c.y + 0}`));
});
