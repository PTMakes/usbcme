import type { ConnectorView, Contact, Polygon } from './types.ts';
import type { ConnectorPinout, PinRole } from './pinouts.ts';
import { bounds, round, toPath } from './shapes.ts';

const SHELL_COLORS = {
  shell: '#B4BBC6',
  shellEdge: '#64748B',
  cavity: '#1E2430',
  edge: '#475569',
};

const ROLE_META: Record<PinRole, { fill: string; label: string }> = {
  power: { fill: '#DC2626', label: 'Power / VBUS' },
  ground: { fill: '#1E293B', label: 'Ground / Shield' },
  usb2: { fill: '#16A34A', label: 'USB 2.0 Data' },
  superspeed: { fill: '#2563EB', label: 'High-Speed / Lane' },
  config: { fill: '#D97706', label: 'Config / CC / ID' },
  sideband: { fill: '#7C3AED', label: 'Sideband / A/V' },
  proprietary: { fill: '#64748B', label: 'Proprietary / Reserved' },
};

const ROLE_ORDER: readonly PinRole[] = [
  'power', 'ground', 'usb2', 'superspeed', 'config', 'sideband', 'proprietary',
];

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const path = (p: Polygon, attrs: string) => `<path d="${toPath(p)}" ${attrs}/>`;

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += ` ${w}`;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Sort pin IDs in natural human order (A1..A12, B1..B12, 1..20, C1..C40, etc.). */
function comparePinIds(a: string, b: string): number {
  const ma = a.match(/^([A-Za-z]*)(\d+)$/);
  const mb = b.match(/^([A-Za-z]*)(\d+)$/);
  if (ma && mb) {
    if (ma[1] !== mb[1]) return ma[1].localeCompare(mb[1]);
    return Number(ma[2]) - Number(mb[2]);
  }
  return a.localeCompare(b);
}

/** Renders a standalone, color-coded pinout diagram SVG for a connector. */
export function renderPinoutSvg(
  name: string,
  view: ConnectorView,
  kind: 'plug' | 'receptacle',
  pinout: ConnectorPinout,
): string {
  const W = 680;
  const PAD = 24;
  const b = bounds(view.outline);
  const geoMargin = 0.5 + (kind === 'receptacle' ? view.wall : 0);
  const geoW = b.w + geoMargin * 2;
  const geoH = b.h + geoMargin * 2;

  const contacts = view.contacts;
  const useLeaders = contacts.length > 0 && contacts.length <= 10;

  // Compute connector diagram scale and center position
  const maxDrawW = useLeaders ? 440 : 540;
  const maxDrawH = useLeaders ? 128 : 132;
  const scale = Math.min(maxDrawW / geoW, maxDrawH / geoH);
  const drawH = geoH * scale;

  const headerY = 30;
  const topCalloutBand = useLeaders ? 74 : 26;
  const bottomCalloutBand = useLeaders ? 74 : 26;
  const diagramTop = 46 + topCalloutBand;
  const diagramCy = diagramTop + drawH / 2;
  const diagramCx = W / 2;

  // Map connector mm coordinates -> canvas SVG coordinates
  const geoCx = b.x0 + b.w / 2;
  const geoCy = b.y0 + b.h / 2;
  const toCanvasX = (x: number) => diagramCx + (x - geoCx) * scale;
  const toCanvasY = (y: number) => diagramCy + (y - geoCy) * scale;

  const tx = round(diagramCx - geoCx * scale);
  const ty = round(diagramCy - geoCy * scale);
  const hairline = round(Math.max(0.03, 0.85 / scale));
  const line = `stroke="${SHELL_COLORS.edge}" stroke-width="${hairline}"`;

  const out: string[] = [];

  // Title (scale font size down slightly for long connector names so it never crowds the borders)
  const sideTitle = `${view.label} Pinout (Front View)`;
  const fullTitle = `${name} — ${sideTitle}`;
  const titleFontSize = fullTitle.length > 68 ? 13 : fullTitle.length > 58 ? 14.5 : 16;
  out.push(
    `<text x="${W / 2}" y="${headerY}" text-anchor="middle" font-size="${titleFontSize}" font-weight="700" fill="#0F172A">${escape(fullTitle)}</text>`,
  );

  // Connector mating face geometry (scaled)
  out.push(`<g transform="translate(${tx} ${ty}) scale(${round(scale)})">`);
  const fill = view.base === 'cavity' ? SHELL_COLORS.cavity : view.insulator;
  if (view.wall === 0) {
    out.push(path(view.outline, `fill="${fill}" ${line}`));
  } else if (kind === 'receptacle') {
    out.push(path(view.outline, `fill="none" stroke="${SHELL_COLORS.shellEdge}" stroke-width="${round(view.wall * 2 + hairline * 2)}"`));
    out.push(path(view.outline, `fill="none" stroke="${SHELL_COLORS.shell}" stroke-width="${round(view.wall * 2)}"`));
    out.push(path(view.outline, `fill="${fill}" ${line}`));
  } else {
    out.push(`<clipPath id="pinout-shell">${path(view.outline, '')}</clipPath>`);
    out.push(path(view.outline, `fill="${fill}" stroke="${SHELL_COLORS.shell}" stroke-width="${round(view.wall * 2)}" clip-path="url(#pinout-shell)"`));
    out.push(path(view.outline, `fill="none" stroke="${SHELL_COLORS.shellEdge}" stroke-width="${round(hairline * 2)}"`));
  }

  for (const p of view.cavities ?? []) out.push(path(p, `fill="${SHELL_COLORS.cavity}" ${line}`));
  for (const p of view.solids ?? []) out.push(path(p, `fill="${view.insulator}" ${line}`));
  for (const p of view.metal ?? []) out.push(path(p, `fill="${SHELL_COLORS.shell}" ${line}`));

  const rolesUsed = new Set<PinRole>();
  const contactStroke = round(Math.max(0.03, 1 / scale));
  for (const c of contacts) {
    const info = pinout.pins[c.pin] ?? { signal: 'Unassigned', role: 'proprietary' as PinRole };
    rolesUsed.add(info.role);
    const color = ROLE_META[info.role].fill;
    const r = round(c.round ? c.w / 2 : Math.min(c.w, c.h) * 0.15);
    out.push(
      `<rect x="${round(c.x - c.w / 2)}" y="${round(c.y - c.h / 2)}" width="${c.w}" height="${c.h}" rx="${r}" fill="${color}" stroke="#FFFFFF" stroke-width="${contactStroke}"><title>Pin ${escape(c.pin)}: ${escape(info.signal)}</title></rect>`,
    );
  }
  out.push('</g>');

  let cursorY = diagramTop + drawH + bottomCalloutBand;

  if (useLeaders) {
    // Group contacts into horizontal rows (contacts within 0.35 mm in Y share a row)
    const sortedByX = [...contacts].sort((a, b) => a.x - b.x || a.y - b.y);
    const rows: { y: number; contacts: Contact[] }[] = [];
    for (const c of [...contacts].sort((a, b) => a.y - b.y || a.x - b.x)) {
      const existing = rows.find((r) => Math.abs(r.y - c.y) < 0.35);
      if (existing) {
        existing.contacts.push(c);
        existing.y = existing.contacts.reduce((sum, item) => sum + item.y, 0) / existing.contacts.length;
      } else {
        rows.push({ y: c.y, contacts: [c] });
      }
    }
    for (const r of rows) r.contacts.sort((a, b) => a.x - b.x);

    const topGroup: Contact[] = [];
    const middleGroup: Contact[] = [];
    const bottomGroup: Contact[] = [];

    if (rows.length <= 1) {
      const n = sortedByX.length;
      sortedByX.forEach((c, i) => {
        // Assign symmetrically from the outside in so even-pin single-row connectors
        // (e.g. 4-pin USB Type-A) mirror left-to-right (outer pins top, inner pins bottom).
        const distFromEdge = Math.min(i, n - 1 - i);
        (distFromEdge % 2 === 0 ? topGroup : bottomGroup).push(c);
      });
    } else if (rows.length === 2) {
      topGroup.push(...rows[0].contacts);
      bottomGroup.push(...rows[1].contacts);
    } else {
      topGroup.push(...rows[0].contacts);
      bottomGroup.push(...rows[rows.length - 1].contacts);
      for (let r = 1; r < rows.length - 1; r++) {
        middleGroup.push(...rows[r].contacts);
      }
    }

    const drawLeaderGroup = (group: Contact[], isTop: boolean) => {
      if (group.length === 0) return;
      const n = group.length;
      const labelHalfW = (c: Contact) => {
        const sig = (pinout.pins[c.pin] ?? { signal: 'Unassigned' }).signal;
        const pinText = `Pin ${c.pin}`;
        return Math.max(pinText.length * 3.4, sig.length * 3.15);
      };
      const edgeMargin = Math.max(
        64,
        Math.ceil(labelHalfW(group[0]) + 18),
        Math.ceil(labelHalfW(group[n - 1]) + 18),
      );
      const spanLeft = edgeMargin;
      const spanRight = W - edgeMargin;
      const step = n === 1 ? 0 : (spanRight - spanLeft) / (n - 1);
      const labelY = isTop ? diagramTop - 48 : diagramTop + drawH + 50;

      group.forEach((c, i) => {
        const info = pinout.pins[c.pin] ?? { signal: 'Unassigned', role: 'proprietary' as PinRole };
        const color = ROLE_META[info.role].fill;
        const px = round(toCanvasX(c.x));
        const py = round(toCanvasY(c.y));
        const lx = round(n === 1 ? W / 2 : spanLeft + i * step);
        const tier = Math.min(i, n - 1 - i);
        const elbowY = isTop
          ? diagramTop - 10 - tier * 7
          : diagramTop + drawH + 10 + tier * 7;
        const lineEndY = isTop ? labelY + 14 : labelY - 14;

        out.push(
          `<polyline points="${px},${py} ${px},${round(elbowY)} ${lx},${round(elbowY)} ${lx},${round(lineEndY)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-opacity="0.85"/>`,
        );
        out.push(`<circle cx="${px}" cy="${py}" r="2.5" fill="${color}" stroke="#FFFFFF" stroke-width="1"/>`);

        // Pin number + signal label
        const pinTextY = isTop ? labelY - 4 : labelY + 2;
        const sigTextY = isTop ? labelY + 9 : labelY + 15;
        out.push(
          `<text x="${lx}" y="${round(pinTextY)}" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">Pin ${escape(c.pin)}</text>`,
        );
        out.push(
          `<text x="${lx}" y="${round(sigTextY)}" text-anchor="middle" font-size="10.5" font-weight="500" fill="#1E293B">${escape(info.signal)}</text>`,
        );
      });
    };

    const drawSideGroup = (group: Contact[]) => {
      if (group.length === 0) return;
      const spanLeft = 64;
      const spanRight = W - 64;
      for (const c of group) {
        const info = pinout.pins[c.pin] ?? { signal: 'Unassigned', role: 'proprietary' as PinRole };
        const color = ROLE_META[info.role].fill;
        const px = round(toCanvasX(c.x));
        const py = round(toCanvasY(c.y));
        const isLeft = c.x < geoCx;
        const lx = isLeft ? spanLeft : spanRight;
        const pinLabel = `Pin ${c.pin}`;
        const halfLabelW = Math.max(pinLabel.length, info.signal.length) * 3.3 + 10;
        const lineEndX = round(isLeft ? lx + halfLabelW : lx - halfLabelW);

        out.push(
          `<line x1="${px}" y1="${py}" x2="${lineEndX}" y2="${py}" stroke="${color}" stroke-width="1.5" stroke-opacity="0.85"/>`,
        );
        out.push(`<circle cx="${px}" cy="${py}" r="2.5" fill="${color}" stroke="#FFFFFF" stroke-width="1"/>`);
        out.push(
          `<text x="${lx}" y="${round(py - 2)}" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">${escape(pinLabel)}</text>`,
        );
        out.push(
          `<text x="${lx}" y="${round(py + 11)}" text-anchor="middle" font-size="10.5" font-weight="500" fill="#1E293B">${escape(info.signal)}</text>`,
        );
      }
    };

    drawLeaderGroup(topGroup, true);
    drawSideGroup(middleGroup);
    drawLeaderGroup(bottomGroup, false);
  } else if (contacts.length > 0) {
    // High-density connector: subtle edge markers on top/bottom + crisp multi-column pin table below
    const ys = contacts.map((c) => c.y);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const singleRow = maxY - minY < 0.35;
    const midY = (minY + maxY) / 2;

    const topContacts = contacts.filter((c) => singleRow || c.y <= midY).sort((a, b) => a.x - b.x);
    const bottomContacts = singleRow ? [] : contacts.filter((c) => c.y > midY).sort((a, b) => a.x - b.x);

    const drawEdgeMarkers = (group: Contact[], isTop: boolean) => {
      if (group.length === 0) return;
      const textY = isTop ? diagramTop - 8 : diagramTop + drawH + 15;
      const maxChars = group.reduce((m, c) => Math.max(m, c.pin.length), 1);
      const minSpacing = maxChars * 5.6 + 5;
      const dx =
        group.length > 1
          ? (toCanvasX(group[group.length - 1].x) - toCanvasX(group[0].x)) / (group.length - 1)
          : Infinity;
      const showEvery = Math.max(1, Math.ceil(minSpacing / Math.max(dx, 1)));

      const indices: number[] = [];
      for (let i = 0; i < group.length; i += showEvery) indices.push(i);
      const last = group.length - 1;
      if (indices[indices.length - 1] !== last) {
        // Keep the last pin labeled cleanly; drop penultimate if it would collide with the last.
        const prev = indices[indices.length - 1];
        if (toCanvasX(group[last].x) - toCanvasX(group[prev].x) < minSpacing && indices.length > 1) {
          indices[indices.length - 1] = last;
        } else {
          indices.push(last);
        }
      }

      for (const i of indices) {
        const c = group[i];
        const info = pinout.pins[c.pin] ?? { signal: 'Unassigned', role: 'proprietary' as PinRole };
        const px = round(toCanvasX(c.x));
        out.push(
          `<text x="${px}" y="${round(textY)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${ROLE_META[info.role].fill}">${escape(c.pin)}</text>`,
        );
      }
    };

    drawEdgeMarkers(topContacts, true);
    drawEdgeMarkers(bottomContacts, false);

    // Multi-column pinout table
    const orderedPins = [...contacts]
      .map((c) => c.pin)
      .sort(comparePinIds);
    const cols = orderedPins.length > 24 ? 3 : 2;
    const rowsPerCol = Math.ceil(orderedPins.length / cols);
    const colW = (W - PAD * 2 - (cols - 1) * 14) / cols;
    const rowH = 20;
    const tableTop = cursorY + 4;

    out.push(
      `<rect x="${PAD}" y="${round(tableTop)}" width="${W - PAD * 2}" height="${round(rowsPerCol * rowH + 16)}" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>`,
    );

    orderedPins.forEach((pinId, idx) => {
      const col = Math.floor(idx / rowsPerCol);
      const rowIdx = idx % rowsPerCol;
      const cellX = PAD + 12 + col * (colW + 14);
      const cellY = tableTop + 18 + rowIdx * rowH;
      const info = pinout.pins[pinId] ?? { signal: 'Unassigned', role: 'proprietary' as PinRole };
      const color = ROLE_META[info.role].fill;

      out.push(`<rect x="${round(cellX)}" y="${round(cellY - 9)}" width="9" height="9" rx="2" fill="${color}"/>`);
      out.push(
        `<text x="${round(cellX + 14)}" y="${round(cellY)}" font-size="10.5" font-weight="700" fill="#0F172A">${escape(pinId)}</text>`,
      );
      out.push(
        `<text x="${round(cellX + 44)}" y="${round(cellY)}" font-size="10.5" fill="#334155">${escape(info.signal)}</text>`,
      );
    });

    cursorY = tableTop + rowsPerCol * rowH + 28;
  } else {
    // Connector with no published contact layout (e.g. GPMI Type-B)
    const boxY = cursorY + 4;
    out.push(
      `<rect x="${PAD + 40}" y="${round(boxY)}" width="${W - (PAD + 40) * 2}" height="48" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>`,
    );
    out.push(
      `<text x="${W / 2}" y="${round(boxY + 29)}" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Physical pin count and contact layout have not been published.</text>`,
    );
    cursorY = boxY + 62;
  }

  // Role Legend
  const activeRoles = ROLE_ORDER.filter((r) => rolesUsed.has(r));
  if (activeRoles.length > 0) {
    const legendY = cursorY + 8;
    const items = activeRoles.map((r) => ({
      fill: ROLE_META[r].fill,
      label: ROLE_META[r].label,
      width: 14 + ROLE_META[r].label.length * 6.1 + 14,
    }));

    // Pack into centered lines that fit inside W - PAD*2
    const lines: (typeof items)[] = [];
    let currentLine: typeof items = [];
    let currentWidth = 0;
    for (const item of items) {
      if (currentLine.length > 0 && currentWidth + item.width > W - PAD * 2) {
        lines.push(currentLine);
        currentLine = [item];
        currentWidth = item.width;
      } else {
        currentLine.push(item);
        currentWidth += item.width;
      }
    }
    if (currentLine.length > 0) lines.push(currentLine);

    lines.forEach((lineItems, li) => {
      const totalLineW = lineItems.reduce((acc, it) => acc + it.width, 0) - 14;
      let lx = (W - totalLineW) / 2;
      const ly = legendY + li * 20;
      for (const it of lineItems) {
        out.push(`<rect x="${round(lx)}" y="${round(ly - 9)}" width="10" height="10" rx="2.5" fill="${it.fill}"/>`);
        out.push(`<text x="${round(lx + 14)}" y="${round(ly)}" font-size="10.5" font-weight="600" fill="#334155">${escape(it.label)}</text>`);
        lx += it.width;
      }
    });

    cursorY = legendY + lines.length * 20 + 6;
  }

  // Optional note footer
  if (pinout.note) {
    const noteLines = wrapText(pinout.note, 92);
    noteLines.forEach((nl, i) => {
      out.push(
        `<text x="${W / 2}" y="${round(cursorY + 12 + i * 15)}" text-anchor="middle" font-size="10.5" fill="#475569">${escape(nl)}</text>`,
      );
    });
    cursorY += 12 + noteLines.length * 15 + 6;
  }

  const H = Math.ceil(cursorY + 12);

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" font-family="Inter, system-ui, -apple-system, sans-serif">`,
    `<title>${escape(`${name} ${sideTitle}`)}</title>`,
    `<desc>${escape(`Generated by scripts/generate-connector-art.ts. Color-coded pinout diagram for ${name}. Source: ${view.source}.`)}</desc>`,
    `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="#EEF2FA" stroke="#CBD5E1" stroke-width="1.5"/>`,
    ...out,
    '</svg>',
    '',
  ].join('\n');
}
