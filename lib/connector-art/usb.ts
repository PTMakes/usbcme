import type { ConnectorArt, ConnectorView, Contact, Polygon } from './types.ts';
import { box, pitched, rect, row, stadium, symmetric } from './shapes.ts';

// Nominal dimensions, copied by hand from the figures named in each `source`.
// Contact heights and most tongue corner radii are not dimensioned in the
// specs; those are illustrative and marked "ill." below.

const WHITE = '#F3F4F1';
const BLACK = '#3A3F47';
const GRAY = '#9AA1AB';
const BLUE = '#3B7DDD';

const USB2 = 'USB 2.0 Specification';
const LEGACY = 'USB 3.1 Legacy Cable and Connector Specification Rev. 1.0';
const MICRO = 'Micro-USB Cables and Connectors Specification Rev. 1.01';
const OTG = 'On-The-Go Supplement to the USB 2.0 Specification Rev. 1.0a';
const TYPE_C = 'USB Type-C Cable and Connector Specification Rel. 2.4';

export const flip = (contacts: readonly Contact[]): Contact[] => contacts.map((c) => ({ ...c, x: -c.x + 0 }));

// ─── Standard-A ───────────────────────────────────────────────────────────────

const A_PINS_X = [-3.5, -1, 1, 3.5]; // pins 1–4, receptacle view
const A_SS_X = [4, 2, 0, -2, -4]; // pins 5–9, receptacle view

function typeA(insulator: string, superSpeed: boolean): ConnectorArt {
  const ss = [5, 6, 7, 8, 9];
  return {
    receptacle: {
      label: 'Receptacle',
      source: superSpeed ? `${LEGACY}, Fig. 5-1` : `${USB2}, Fig. 6-7`,
      fidelity: 'drawing',
      outline: rect(0, 0, 12.5, 5.12, 0.64),
      wall: 0.3, // 13.10 REF outside width
      base: 'cavity',
      solids: [box(-5.55, -1.84, 5.55, 0, 0.32)], // 11.10 × 1.84, underside on the opening's centre line
      contacts: [
        ...row([1, 2, 3, 4], A_PINS_X, 0.24, 1, 0.48), // height ill.
        ...(superSpeed ? row(ss, A_SS_X, -0.14, 0.9, 0.2) : []), // size ill.
      ],
      insulator,
    },
    plug: {
      label: 'Plug',
      source: superSpeed ? `${LEGACY}, Fig. 5-4` : `${USB2}, Fig. 6-9`,
      fidelity: 'drawing',
      outline: rect(0, 0, 12, 4.5, 0.64),
      wall: 0.315,
      base: 'insulator',
      cavities: [box(-5.685, -1.935, 5.685, 0.015, 0.32)], // 1.95 above the insulator
      contacts: [
        ...flip(row([1, 2, 3, 4], A_PINS_X, 0.12, 1, 0.21)), // height ill.
        ...(superSpeed ? flip(row(ss, A_SS_X, -0.3, 0.55, 0.6)) : []), // 0.60 MIN high
      ],
      insulator,
    },
  };
}

// ─── Standard-B (origin on the centre of the tongue) ──────────────────────────

const bContacts = (y: number, w: number, h: number) => [
  ...row([2, 1], [-1.25, 1.25], -y, w, h),
  ...row([3, 4], [-1.25, 1.25], y, w, h),
];

function typeB(insulator: string): ConnectorArt {
  return {
    receptacle: {
      label: 'Receptacle',
      source: `${USB2}, Fig. 6-8`,
      fidelity: 'drawing',
      outline: symmetric([[2.595, -3.89, 0.38], [4.225, -2.26, 0.38], [4.225, 3.89, 0.38]]), // 8.45 × 7.78, 1.63 chamfers
      wall: 0.3, // ill.
      base: 'cavity',
      solids: [rect(0, 0, 5.6, 3.18, 0.1)],
      contacts: bContacts(1.74, 1, 0.3), // height ill.
      insulator,
    },
    plug: {
      label: 'Plug',
      source: `${USB2}, Fig. 6-10`,
      fidelity: 'drawing',
      outline: symmetric([[2.54, -3.63, 0.38], [4, -2.17, 0.38], [4, 3.63, 0.38]]), // 8.00 × 7.26, 1.46 chamfers
      wall: 0.315,
      base: 'insulator',
      cavities: [rect(0, 0, 5.83, 3.29, 0.05)],
      contacts: flip(bContacts(1.76, 1.16, 0.23)),
      insulator,
    },
  };
}

const typeB3: ConnectorArt = {
  receptacle: {
    label: 'Receptacle',
    source: `${LEGACY}, Fig. 5-9`,
    fidelity: 'drawing',
    outline: symmetric([[3.295, -6.91, 0.38], [3.295, -3.35], [4.225, -2.42], [4.225, 3.89, 0.38]]), // 8.45 / 6.59 × 10.80
    wall: 0.3, // ill.
    base: 'cavity',
    solids: [rect(0, 0, 5.6, 3.18, 0.1), box(-2.795, -6.41, 2.795, -4.8, 0.5)], // upper tongue 5.59 × 1.61
    contacts: [
      ...bContacts(1.74, 1, 0.3),
      ...row([5, 6, 7, 8, 9], [-2, -1, 0, 1, 2], -4.9, 0.5, 0.2),
    ],
    insulator: BLUE,
  },
  plug: {
    label: 'Plug',
    source: `${LEGACY}, Fig. 5-10`,
    fidelity: 'drawing',
    outline: symmetric([[3.195, -6.81, 0.8], [3.195, -3.1, 0.4], [4, -2.295, 0.7], [4, 3.63, 0.6]]), // 8.00 / 6.39 × 10.44
    wall: 0.25,
    base: 'insulator',
    cavities: [rect(0, 0, 5.83, 3.29, 0.05), box(-2.9, -6.51, 2.9, -4.61, 0.5)],
    contacts: [
      ...flip(bContacts(1.76, 1, 0.23)),
      ...flip(row([5, 6, 7, 8, 9], [-2, -1, 0, 1, 2], -4.9, 0.55, 0.5)), // height ill.
    ],
    insulator: BLUE,
  },
};

// ─── Mini (origin at the top of the receptacle opening) ───────────────────────

const MINI_X = pitched(5, 0.8);
const MINI_OFFSET_Y = 0.05; // centres the 3.0 plug in the 3.1 opening
const MINI_TONGUE: Polygon = symmetric([[2.3, 1.05, 0.1], [2.3, 1.95], [1.755, 2.65, 0.1]]);

function miniReceptacle(source: string, outline: Polygon, insulator: string): ConnectorView {
  return {
    label: 'Receptacle', source, fidelity: 'drawing', outline, wall: 0.3, base: 'cavity',
    solids: [MINI_TONGUE],
    contacts: row([1, 2, 3, 4, 5], MINI_X, 0.9, 0.35, 0.3), // size ill.
    insulator,
  };
}

function miniPlug(source: string, outline: Polygon, cavity: Polygon, insulator: string): ConnectorView {
  return {
    label: 'Plug', source, fidelity: 'drawing', outline, wall: 0.3, base: 'insulator', cavities: [cavity],
    contacts: flip(row([1, 2, 3, 4, 5], MINI_X, 0.8, 0.35, 0.3)), // size ill.
    insulator,
  };
}

const miniB: ConnectorArt = {
  mateOffsetY: MINI_OFFSET_Y,
  // The receptacle's shoulder height is not dimensioned; it follows the plug's 1.08 / 1.65 with clearance.
  receptacle: miniReceptacle(
    'Mini-B ECN to the USB 2.0 Specification, Fig. 6-11',
    symmetric([[3.45, 0, 0.3], [3.45, 1.17, 0.3], [2.935, 1.75, 0.7], [2.935, 3.1, 0.3]]),
    BLACK,
  ),
  plug: miniPlug(
    'Mini-B ECN to the USB 2.0 Specification, Fig. 6-15',
    symmetric([[3.4, 0, 0.55], [3.4, 1.08, 0.55], [2.835, 1.65, 0.25], [2.835, 3, 0.55]]),
    box(-2.4, 0.9, 2.4, 2.7),
    BLACK,
  ),
};

const miniA: ConnectorArt = {
  mateOffsetY: MINI_OFFSET_Y,
  receptacle: miniReceptacle(
    `${OTG}, Fig. 4-8`,
    symmetric([[3.45, 0, 0.3], [3.45, 2.3, 0.3], [2.65, 2.3, 0.3], [2.05, 3.1, 0.3]]),
    WHITE,
  ),
  plug: miniPlug(
    `${OTG}, Fig. 4-6`,
    symmetric([[3.4, 0, 0.55], [3.4, 2.15, 0.55], [2.6, 2.15, 0.25], [1.965, 3, 0.55]]),
    symmetric([[2.4, 0.9], [2.4, 1.91], [1.814, 2.7]]), // follows the 0.3 wall
    WHITE,
  ),
};

const miniAB: ConnectorArt = {
  mateOffsetY: MINI_OFFSET_Y,
  receptacle: miniReceptacle(
    `${OTG}, Fig. 4-9`,
    symmetric([[3.45, 0, 0.3], [3.45, 1.93, 0.3], [2.66, 3.1, 0.3]]),
    GRAY,
  ),
};

// ─── Micro (origin at the top of the opening, on the 5-pin USB 2.0 tongue) ────

const MICRO_X = pitched(5, 0.65);
const MICRO_SS_X = pitched(5, 0.65, 6.7);
const MICRO_OFFSET_Y = 0.025; // centres the 1.80 plug in the 1.85 opening
// Tongue 0.60 thick, at least 0.22 below the opening's top edge; drawn at 0.30.
const microTongue = (cx: number, w: number): Polygon => box(cx - w / 2, 0.3, cx + w / 2, 0.9, 0.1);
const microSlot = (cx: number): Polygon => box(cx - 1.8, 0.21, cx + 1.8, 0.95);

function microReceptacle(source: string, outline: Polygon, insulator: string, superSpeed = false): ConnectorView {
  return {
    label: 'Receptacle', source, fidelity: 'drawing', outline, wall: 0.3, base: 'cavity',
    solids: [microTongue(0, 3.5), ...(superSpeed ? [microTongue(6.7, 3.35)] : [])],
    contacts: [
      ...row([1, 2, 3, 4, 5], MICRO_X, 0.85, 0.37, 0.18), // height ill.
      ...(superSpeed ? row([6, 7, 8, 9, 10], MICRO_SS_X, 0.85, 0.37, 0.18) : []),
    ],
    insulator,
  };
}

function microPlug(source: string, outline: Polygon, insulator: string, superSpeed = false): ConnectorView {
  return {
    label: 'Plug', source, fidelity: 'drawing', outline, wall: 0.2, base: 'insulator', // 0.22 MAX shell
    cavities: [microSlot(0), ...(superSpeed ? [microSlot(-6.7)] : [])],
    contacts: [
      ...flip(row([1, 2, 3, 4, 5], MICRO_X, 0.98, 0.2, 0.3)), // size ill.
      ...(superSpeed ? flip(row([6, 7, 8, 9, 10], MICRO_SS_X, 0.98, 0.2, 0.3)) : []),
    ],
    insulator,
  };
}

const MICRO_B_OPENING: Polygon = symmetric([[3.45, 0, 0.3], [3.45, 1.1, 0.2], [2.7, 1.85, 0.2]]);
const MICRO_B_SHELL: Polygon = symmetric([[3.425, 0, 0.4], [3.425, 1.03, 0.2], [2.65, 1.8, 0.2]]);

const microB: ConnectorArt = {
  mateOffsetY: MICRO_OFFSET_Y,
  receptacle: microReceptacle(`${MICRO}, Fig. 4-10`, MICRO_B_OPENING, BLACK),
  plug: microPlug(`${MICRO}, Fig. 4-7`, MICRO_B_SHELL, BLACK),
};
const microA: ConnectorArt = {
  mateOffsetY: MICRO_OFFSET_Y,
  plug: microPlug(`${MICRO}, Fig. 4-6`, box(-3.425, 0, 3.425, 1.8, 0.4), WHITE),
};
const microAB: ConnectorArt = {
  mateOffsetY: MICRO_OFFSET_Y,
  receptacle: microReceptacle(`${MICRO}, Fig. 4-9`, box(-3.45, 0, 3.45, 1.85, 0.3), GRAY),
};

const microB3: ConnectorArt = {
  mateOffsetY: MICRO_OFFSET_Y,
  receptacle: microReceptacle(
    `${LEGACY}, Fig. 5-12 (Key B)`,
    [
      [-3.45, 0, 0.3], [8.8, 0, 0.3], [8.8, 1.85, 0.3], [4.53, 1.85, 0.2], [4.53, 0.61, 0.15], [3.94, 0.61, 0.15],
      [2.7, 1.85, 0.2], [-2.7, 1.85, 0.2], [-3.45, 1.1, 0.2],
    ],
    BLACK, true,
  ),
  plug: microPlug(
    `${LEGACY}, Fig. 5-13`,
    [
      [-8.775, 0, 0.4], [3.425, 0, 0.4], [3.425, 1.03, 0.2], [2.65, 1.8, 0.2], [-2.65, 1.8, 0.2], [-3.425, 1.03, 0.2],
      [-3.425, 0.55, 0.2], [-4.625, 0.55, 0.2], [-4.625, 1.8, 0.4], [-8.775, 1.8, 0.4],
    ],
    BLACK, true,
  ),
};
const microA3: ConnectorArt = {
  mateOffsetY: MICRO_OFFSET_Y,
  plug: microPlug(
    `${LEGACY}, Fig. 5-13 (cont.)`,
    [
      [-8.775, 0, 0.4], [3.425, 0, 0.4], [3.425, 1.8, 0.4], [-3.425, 1.8, 0.4],
      [-3.425, 0.55, 0.2], [-4.625, 0.55, 0.2], [-4.625, 1.8, 0.4], [-8.775, 1.8, 0.4],
    ],
    WHITE, true,
  ),
};
const microAB3: ConnectorArt = {
  mateOffsetY: MICRO_OFFSET_Y,
  receptacle: microReceptacle(
    `${LEGACY}, Fig. 5-12 (Key AB)`,
    [
      [-3.45, 0, 0.3], [8.8, 0, 0.3], [8.8, 1.85, 0.3], [4.53, 1.85, 0.2], [4.53, 0.61, 0.15], [3.45, 0.61, 0.15],
      [3.45, 1.85, 0.2], [-3.45, 1.85, 0.3],
    ],
    GRAY, true,
  ),
};

// ─── Type-C ───────────────────────────────────────────────────────────────────

const C_X = pitched(12, 0.5);

/** Receptacle-view contacts for the positions (1–12) fitted on each side. */
function cContacts(a: readonly number[], b: readonly number[], y: number, h: number): Contact[] {
  return [
    ...row(a.map((n) => `A${n}`), a.map((n) => C_X[n - 1]), -y, 0.25, h),
    ...row(b.map((n) => `B${n}`), b.map((n) => C_X[12 - n]), y, 0.25, h),
  ];
}

const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const USB2_ONLY = [1, 4, 5, 6, 7, 8, 9, 12]; // no SuperSpeed contacts
const POWER_ONLY = [1, 4, 5, 6, 7, 9, 12]; // SBU (A8/B8) optional, so left out

function typeC(positions: readonly number[], receptacleSource: string, plugSource: string): ConnectorArt {
  return {
    receptacle: {
      label: 'Receptacle',
      source: receptacleSource,
      fidelity: 'drawing',
      outline: stadium(8.34, 2.56),
      wall: 0.15, // ill.
      base: 'cavity',
      solids: [rect(0, 0, 6.69, 0.7, 0.15)],
      contacts: cContacts(positions, positions, 0.33, 0.12), // height ill.
      insulator: BLACK,
    },
    plug: {
      label: 'Plug',
      source: plugSource,
      fidelity: 'drawing',
      outline: stadium(8.25, 2.4),
      wall: 0.2, // ill.
      base: 'insulator',
      cavities: [rect(0, 0, 6.83, 1.3, 0.3)], // 6.83 wide; height scaled from the figure
      // A plug has no B6/B7: D+/D− are on one side only.
      contacts: flip(cContacts(positions, positions.filter((n) => n !== 6 && n !== 7), 0.5, 0.3)),
      insulator: BLACK,
    },
  };
}

// ─── Index ────────────────────────────────────────────────────────────────────

const withNote = (art: ConnectorArt, source: string, caveat: string): ConnectorArt => ({
  ...art,
  ...(art.plug && { plug: { ...art.plug, source, caveat, fidelity: 'partial' } }),
  ...(art.receptacle && { receptacle: { ...art.receptacle, source, caveat, fidelity: 'partial' } }),
});

const PD2 = 'USB Power Delivery Specification Rev. 2.0';

export const usbArt = {
  'usb-type-a-1': typeA(WHITE, false),
  'usb-type-b-1': typeB(WHITE),
  'usb-type-a-2': typeA(BLACK, false),
  'usb-type-b-2': typeB(BLACK),
  'usb-mini-b-2': miniB,
  'usb-mini-a-2': miniA,
  'usb-mini-ab-2': miniAB,
  'usb-micro-a-2': microA,
  'usb-micro-ab-2': microAB,
  'usb-micro-b-2': microB,
  'usb-type-a-3': typeA(BLUE, true),
  'usb-type-b-3': typeB3,
  'usb-micro-a-3': microA3,
  'usb-micro-ab-3': microAB3,
  'usb-micro-b-3': microB3,
  'usb-type-c': typeC(ALL, `${TYPE_C}, Fig. 3-1`, `${TYPE_C}, Fig. 3-3`),
  'usb-type-c-usb2': typeC(USB2_ONLY, `${TYPE_C}, §3.2 (USB 2.0 receptacle)`, `${TYPE_C}, §3.2 (USB 2.0 plug)`),
  'usb-type-c-power-only': {
    receptacle: typeC(POWER_ONLY, `${TYPE_C}, §3.2 (Power-Only receptacle)`, '').receptacle,
    plug: {
      ...typeC(POWER_ONLY, '', `${TYPE_C}, §3.2 (Power-Only plug)`).plug!,
      contacts: flip(cContacts([1, 4, 5, 9, 12], [1, 4, 9, 12], 0.5, 0.3)),
    },
  },
  'usb-pd-standard-a': withNote(typeA(BLUE, true), `${PD2}, §3.1.1; ${LEGACY}, Fig. 5-1 and 5-4`,
    'Mating face of the USB 3.1 version. The PD-detect and insertion-detect features are not drawn.'),
  'usb-pd-standard-b': withNote(typeB3, `${PD2}, §3.1.1; ${LEGACY}, Fig. 5-9 and 5-10`,
    'Mating face of the USB 3.1 version. The extra ID contact is not drawn.'),
  'usb-pd-micro': withNote(microB, `${PD2}, §3.1.1; ${MICRO}, Fig. 4-7 and 4-10`,
    'Micro-B shown. PD Micro connectors are mechanically identical to the ordinary ones.'),
} as const satisfies Record<string, ConnectorArt>;

/** Plugs that must also fit a receptacle other than their own. */
export const crossFits: readonly [plug: keyof typeof usbArt, receptacle: keyof typeof usbArt][] = [
  ['usb-type-a-2', 'usb-type-a-3'],
  ['usb-type-a-3', 'usb-type-a-2'],
  ['usb-type-b-2', 'usb-type-b-3'],
  ['usb-mini-a-2', 'usb-mini-ab-2'],
  ['usb-mini-b-2', 'usb-mini-ab-2'],
  ['usb-micro-a-2', 'usb-micro-ab-2'],
  ['usb-micro-b-2', 'usb-micro-ab-2'],
  ['usb-micro-b-2', 'usb-micro-b-3'],
  ['usb-micro-a-2', 'usb-micro-ab-3'],
  ['usb-micro-b-2', 'usb-micro-ab-3'],
  ['usb-micro-a-3', 'usb-micro-ab-3'],
  ['usb-micro-b-3', 'usb-micro-ab-3'],
];

/** Plugs the keying must keep out. */
export const crossBlocks: readonly [plug: keyof typeof usbArt, receptacle: keyof typeof usbArt][] = [
  ['usb-type-b-3', 'usb-type-b-2'],
  ['usb-mini-b-2', 'usb-mini-a-2'],
  ['usb-mini-a-2', 'usb-mini-b-2'],
  ['usb-micro-a-2', 'usb-micro-b-2'],
  ['usb-micro-a-3', 'usb-micro-b-3'],
  ['usb-micro-b-3', 'usb-micro-b-2'],
];

