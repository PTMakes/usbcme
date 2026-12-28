import type { Contact, Polygon, Vertex } from './types.ts';

/** Rectangle from its centre and size. */
export function rect(cx: number, cy: number, w: number, h: number, r = 0): Polygon {
  return box(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, r);
}

/** Rectangle from two corners. */
export function box(x0: number, y0: number, x1: number, y1: number, r = 0): Polygon {
  return [[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]];
}

/** Full-radius slot. */
export function stadium(w: number, h: number, cx = 0, cy = 0): Polygon {
  return rect(cx, cy, w, h, Math.min(w, h) / 2);
}

export function circle(cx: number, cy: number, d: number): Polygon {
  return stadium(d, d, cx, cy);
}

/** Left-right symmetric outline from its right-hand vertices, listed top to bottom. */
export function symmetric(right: Polygon): Polygon {
  return [...right, ...[...right].reverse().map(([x, y, r]): Vertex => [-x, y, r])];
}

export function mirror(p: Polygon): Polygon {
  return p.map(([x, y, r]): Vertex => [-x, y, r]).reverse();
}

export function translate(p: Polygon, dx: number, dy: number): Polygon {
  return p.map(([x, y, r]): Vertex => [x + dx, y + dy, r]);
}

/** Contacts of one row; `pins` maps to `xs` in order. */
export function row(
  pins: readonly (string | number)[], xs: readonly number[], y: number, w: number, h: number,
): Contact[] {
  if (pins.length !== xs.length) throw new Error(`row: ${pins.length} pins but ${xs.length} positions`);
  return pins.map((pin, i) => ({ pin: String(pin), x: xs[i], y, w, h }));
}

/** `count` positions at `pitch`, centred on `centre`, left to right. */
export function pitched(count: number, pitch: number, centre = 0): number[] {
  return Array.from({ length: count }, (_, i) => round(centre + (i - (count - 1) / 2) * pitch));
}

export function round(n: number): number {
  return Math.round(n * 1000) / 1000 + 0;
}

interface Corner {
  readonly start: readonly [number, number];
  readonly end: readonly [number, number];
  readonly vertex: readonly [number, number];
  readonly r: number;
  readonly sweep: 0 | 1;
}

/** Tangent points of each rounded corner. Radii too big for their edges shrink to fit. */
function corners(p: Polygon): Corner[] {
  const n = p.length;
  const geo = p.map((v, i) => {
    const a = p[(i - 1 + n) % n];
    const b = p[(i + 1) % n];
    const la = Math.hypot(a[0] - v[0], a[1] - v[1]);
    const lb = Math.hypot(b[0] - v[0], b[1] - v[1]);
    const ua = [(a[0] - v[0]) / la, (a[1] - v[1]) / la] as const;
    const ub = [(b[0] - v[0]) / lb, (b[1] - v[1]) / lb] as const;
    const angle = Math.acos(Math.max(-1, Math.min(1, ua[0] * ub[0] + ua[1] * ub[1])));
    const tan = Math.tan(angle / 2);
    return { v, ua, ub, lb, tan, t: (v[2] ?? 0) / tan, cross: ua[0] * ub[1] - ua[1] * ub[0] };
  });
  const scale = geo.map(() => 1);
  geo.forEach((g, i) => {
    const j = (i + 1) % n;
    const need = g.t + geo[j].t;
    if (need > g.lb) {
      scale[i] = Math.min(scale[i], g.lb / need);
      scale[j] = Math.min(scale[j], g.lb / need);
    }
  });
  return geo.map((g, i) => {
    const t = g.t * scale[i];
    return {
      start: [g.v[0] + g.ua[0] * t, g.v[1] + g.ua[1] * t],
      end: [g.v[0] + g.ub[0] * t, g.v[1] + g.ub[1] * t],
      vertex: [g.v[0], g.v[1]],
      r: t * g.tan,
      sweep: g.cross < 0 ? 1 : 0,
    };
  });
}

/** SVG path data for a rounded polygon. */
export function toPath(p: Polygon): string {
  const parts = corners(p).map((c, i) => {
    const start = `${i === 0 ? 'M' : 'L'}${round(c.start[0])} ${round(c.start[1])}`;
    if (c.r < 1e-6) return start;
    return `${start}A${round(c.r)} ${round(c.r)} 0 0 ${c.sweep} ${round(c.end[0])} ${round(c.end[1])}`;
  });
  return `${parts.join('')}Z`;
}

/** Points along the rounded outline, for fit checks. */
export function flatten(p: Polygon, steps = 8): [number, number][] {
  const out: [number, number][] = [];
  for (const c of corners(p)) {
    if (c.r < 1e-6) {
      out.push([c.vertex[0], c.vertex[1]]);
      continue;
    }
    // Centre sits on the bisector, i.e. from the vertex through the chord midpoint.
    const mx = (c.start[0] + c.end[0]) / 2 - c.vertex[0];
    const my = (c.start[1] + c.end[1]) / 2 - c.vertex[1];
    const mid = Math.hypot(mx, my);
    const t = Math.hypot(c.start[0] - c.vertex[0], c.start[1] - c.vertex[1]);
    const toCentre = Math.hypot(t, c.r);
    const cx = c.vertex[0] + (mx / mid) * toCentre;
    const cy = c.vertex[1] + (my / mid) * toCentre;
    const a0 = Math.atan2(c.start[1] - cy, c.start[0] - cx);
    let da = Math.atan2(c.end[1] - cy, c.end[0] - cx) - a0;
    if (da > Math.PI) da -= 2 * Math.PI;
    if (da < -Math.PI) da += 2 * Math.PI;
    for (let i = 0; i <= steps; i++) {
      const a = a0 + (da * i) / steps;
      out.push([cx + Math.cos(a) * c.r, cy + Math.sin(a) * c.r]);
    }
  }
  return out;
}

export function bounds(p: Polygon): { x0: number; y0: number; x1: number; y1: number; w: number; h: number } {
  const pts = flatten(p);
  const xs = pts.map(([x]) => x);
  const ys = pts.map(([, y]) => y);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  return { x0, y0, x1, y1, w: round(x1 - x0), h: round(y1 - y0) };
}
