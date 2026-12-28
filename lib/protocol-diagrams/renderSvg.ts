import type { ProtocolDiagram, WireKind } from '@/data/protocolDiagrams';

const KIND_STYLE: Record<WireKind, { stroke: string; bg: string; label: string }> = {
  link: { stroke: '#D97706', bg: '#FEF3C7', label: 'Link / Physical' },
  sideband: { stroke: '#0D9488', bg: '#CCFBF1', label: 'Sideband / CC' },
  control: { stroke: '#7C3AED', bg: '#EDE9FE', label: 'Control / Setup' },
  data: { stroke: '#2563EB', bg: '#DBEAFE', label: 'Data / Payload' },
  handshake: { stroke: '#16A34A', bg: '#DCFCE7', label: 'Handshake / Credits' },
};

const KIND_ORDER: readonly WireKind[] = ['link', 'sideband', 'control', 'data', 'handshake'];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Renders a full, self-contained Host (left) ↔ Device (right) wire-protocol sequence SVG. */
export function renderProtocolDiagramSvg(diagram: ProtocolDiagram, protocolName?: string): string {
  const W = 720;
  const HOST_X = 96;
  const DEV_X = 624;
  const MID_X = (HOST_X + DEV_X) / 2;

  const hostLabel = diagram.hostLabel ?? 'HOST';
  const deviceLabel = diagram.deviceLabel ?? 'DEVICE';

  const headerTop = 28;
  const boxY = 66;
  const boxH = 34;
  const boxW = 148;
  const lifelineTop = boxY + boxH;

  // Group steps into visual layout with phase dividers
  const PHASE_H = 26;
  const STEP_H = 54;

  const out: string[] = [];
  const usedKinds = new Set<WireKind>();

  let y = lifelineTop + 14;
  let lastPhase = '';

  // First pass: calculate total height
  let calcY = y;
  for (const step of diagram.steps) {
    if (step.phase !== lastPhase) {
      calcY += PHASE_H;
      lastPhase = step.phase;
    }
    calcY += STEP_H;
  }
  const lifelineBottom = calcY + 12;

  // Header title & subtitle
  const heading = protocolName ? `${protocolName.replace(/\n/g, ' ')} — Wire Sequence` : diagram.title;
  out.push(
    `<text x="${W / 2}" y="${headerTop}" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A">${esc(heading)}</text>`,
    `<text x="${W / 2}" y="${headerTop + 18}" text-anchor="middle" font-size="11.5" fill="#475569">${esc(diagram.subtitle)}</text>`,
  );

  // Lifelines (behind arrows)
  out.push(
    `<line x1="${HOST_X}" y1="${lifelineTop}" x2="${HOST_X}" y2="${lifelineBottom}" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 4"/>`,
    `<line x1="${DEV_X}" y1="${lifelineTop}" x2="${DEV_X}" y2="${lifelineBottom}" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 4"/>`,
  );

  // Host & Device endpoint header boxes
  out.push(
    `<rect x="${HOST_X - boxW / 2}" y="${boxY}" width="${boxW}" height="${boxH}" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>`,
    `<text x="${HOST_X}" y="${boxY + 21}" text-anchor="middle" font-size="12" font-weight="700" fill="#60A5FA">${esc(hostLabel)}</text>`,
    `<rect x="${DEV_X - boxW / 2}" y="${boxY}" width="${boxW}" height="${boxH}" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>`,
    `<text x="${DEV_X}" y="${boxY + 21}" text-anchor="middle" font-size="12" font-weight="700" fill="#34D399">${esc(deviceLabel)}</text>`,
  );

  // Steps & phases
  lastPhase = '';
  for (const step of diagram.steps) {
    if (step.phase !== lastPhase) {
      const py = y + 14;
      const pillW = Math.max(120, step.phase.length * 7 + 26);
      out.push(
        `<line x1="${HOST_X + 12}" y1="${py}" x2="${DEV_X - 12}" y2="${py}" stroke="#CBD5E1" stroke-width="1"/>`,
        `<rect x="${MID_X - pillW / 2}" y="${py - 10}" width="${pillW}" height="20" rx="10" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1"/>`,
        `<text x="${MID_X}" y="${py + 3.5}" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="0.6" fill="#334155">${esc(step.phase.toUpperCase())}</text>`,
      );
      y += PHASE_H;
      lastPhase = step.phase;
    }

    const style = KIND_STYLE[step.kind];
    usedKinds.add(step.kind);

    const arrowY = y + 24;
    const x1 = HOST_X + 6;
    const x2 = DEV_X - 6;

    // Arrow line + arrowheads
    out.push(`<line x1="${x1}" y1="${arrowY}" x2="${x2}" y2="${arrowY}" stroke="${style.stroke}" stroke-width="2.2"/>`);

    if (step.dir === 'host-to-device' || step.dir === 'bidirectional') {
      out.push(`<polygon points="${x2},${arrowY} ${x2 - 10},${arrowY - 5} ${x2 - 10},${arrowY + 5}" fill="${style.stroke}"/>`);
    }
    if (step.dir === 'device-to-host' || step.dir === 'bidirectional') {
      out.push(`<polygon points="${x1},${arrowY} ${x1 + 10},${arrowY - 5} ${x1 + 10},${arrowY + 5}" fill="${style.stroke}"/>`);
    }

    // Endpoint node dots
    out.push(
      `<circle cx="${HOST_X}" cy="${arrowY}" r="3.5" fill="${style.stroke}" stroke="#EEF2FA" stroke-width="1.5"/>`,
      `<circle cx="${DEV_X}" cy="${arrowY}" r="3.5" fill="${style.stroke}" stroke="#EEF2FA" stroke-width="1.5"/>`,
    );

    // Command pill centered above arrow
    const cmdW = Math.min(440, Math.max(96, step.command.length * 6.8 + 20));
    out.push(
      `<rect x="${MID_X - cmdW / 2}" y="${arrowY - 21}" width="${cmdW}" height="18" rx="5" fill="${style.bg}" stroke="${style.stroke}" stroke-width="1"/>`,
      `<text x="${MID_X}" y="${arrowY - 8.5}" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">${esc(step.command)}</text>`,
      `<text x="${MID_X}" y="${arrowY + 15}" text-anchor="middle" font-size="10.5" fill="#334155">${esc(step.detail)}</text>`,
    );

    y += STEP_H;
  }

  // Bottom Host & Device caps
  const capY = lifelineBottom;
  out.push(
    `<rect x="${HOST_X - 44}" y="${capY}" width="88" height="22" rx="6" fill="#1E293B"/>`,
    `<text x="${HOST_X}" y="${capY + 14.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#60A5FA">HOST</text>`,
    `<rect x="${DEV_X - 44}" y="${capY}" width="88" height="22" rx="6" fill="#1E293B"/>`,
    `<text x="${DEV_X}" y="${capY + 14.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#34D399">DEVICE</text>`,
  );

  // Legend row
  const activeKinds = KIND_ORDER.filter((k) => usedKinds.has(k));
  const legendY = capY + 42;
  const items = activeKinds.map((k) => ({
    ...KIND_STYLE[k],
    width: 14 + KIND_STYLE[k].label.length * 6.2 + 16,
  }));
  const totalW = items.reduce((a, b) => a + b.width, 0) - 16;
  let lx = (W - totalW) / 2;
  for (const it of items) {
    out.push(
      `<rect x="${lx}" y="${legendY - 9}" width="10" height="10" rx="2.5" fill="${it.stroke}"/>`,
      `<text x="${lx + 14}" y="${legendY}" font-size="10.5" font-weight="600" fill="#334155">${esc(it.label)}</text>`,
    );
    lx += it.width;
  }

  const H = legendY + 22;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" font-family="Inter, system-ui, -apple-system, sans-serif">`,
    `<title>${esc(heading)}</title>`,
    `<desc>${esc(diagram.summary)}</desc>`,
    `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="#EEF2FA" stroke="#CBD5E1" stroke-width="1.5"/>`,
    ...out,
    '</svg>',
  ].join('\n');
}

export function protocolDiagramDataUri(diagram: ProtocolDiagram, protocolName?: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderProtocolDiagramSvg(diagram, protocolName))}`;
}
