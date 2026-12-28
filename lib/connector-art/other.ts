import type { ConnectorArt, Contact, Polygon } from './types.ts';
import { box, circle, mirror, pitched, rect, row, stadium } from './shapes.ts';
import { flip } from './usb.ts';

const BLACK = '#3A3F47';
const WHITE = '#F3F4F1';
const BLUE = '#3B7DDD';

const odd = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
const even = odd.map((n) => n + 1);
const reversed = <T,>(a: readonly T[]) => [...a].reverse();

// ─── Mini DisplayPort ─────────────────────────────────────────────────────────

const MDP = 'VESA Mini DisplayPort Connector Standard 1.0';
const mdpContacts = (y: number, h: number, w: number) => [
  ...row(reversed(odd), pitched(10, 0.6), -y, w, h),
  ...row(reversed(even), pitched(10, 0.6), y, w, h),
];
const chamferedBottom = (halfW: number, halfH: number, halfFlat: number, r: number): Polygon => {
  const c = halfW - halfFlat;
  return [
    [-halfW, -halfH, r], [halfW, -halfH, r], [halfW, halfH - c, r], [halfFlat, halfH, r],
    [-halfFlat, halfH, r], [-halfW, halfH - c, r],
  ];
};

const miniDisplayPort: ConnectorArt = {
  receptacle: {
    label: 'Receptacle', source: `${MDP}, Fig. 2-16 and 2-17`, fidelity: 'drawing',
    outline: chamferedBottom(3.75, 2.3, 2.8, 0.35), // 7.50 × 4.60, 5.60 flat
    wall: 0.4, base: 'cavity',
    solids: [rect(0, 0, 6.7, 1.4, 0.2)],
    contacts: mdpContacts(0.7, 0.15, 0.3),
    insulator: BLACK,
  },
  plug: {
    label: 'Plug', source: `${MDP}, Fig. 2-14 and 2-15`, fidelity: 'drawing',
    outline: chamferedBottom(3.7, 2.25, 2.68, 0.6), // 7.40 × 4.50, 5.36 flat
    wall: 0.3, base: 'insulator',
    cavities: [rect(0, 0, 6.8, 1.6, 0.1)],
    contacts: flip(mdpContacts(0.85, 0.5, 0.28)), // height ill.
    insulator: BLACK,
  },
};

// ─── DisplayPort ──────────────────────────────────────────────────────────────

const DP = 'VESA DisplayPort Standard 1.2';
/** The tongue is a downward-opening channel, 0.5 mm off the opening's centre line. */
const dpContacts = (y: number, h: number, w: number) => [
  ...row(reversed(odd), pitched(10, 1, 1), -y, w, h),
  ...row(reversed(even), pitched(10, 1, 0.5), y, w, h),
];

const displayPort: ConnectorArt = {
  receptacle: {
    label: 'Receptacle', source: `${DP}, Fig. 4-25`, fidelity: 'drawing',
    outline: [[-8.05, -2.38, 0.3], [8.05, -2.38, 0.3], [8.05, 2.38, 0.3], [-6.41, 2.38, 0.1], [-8.05, 0.74, 0.1]],
    wall: 0.3, // ill.
    base: 'cavity',
    solids: [[
      [-5.5, -0.39], [6.5, -0.39], [6.5, 1.25], [5.75, 1.25], [5.75, 0.39], [-4.75, 0.39], [-4.75, 1.25], [-5.5, 1.25],
    ]],
    contacts: dpContacts(0.42, 0.18, 0.45), // height ill.
    insulator: BLACK,
  },
  plug: {
    label: 'Plug', source: `${DP}, Fig. 4-26`, fidelity: 'drawing',
    outline: [[-7.95, -2.33, 0.45], [7.95, -2.33, 0.45], [7.95, 0.67, 0.5], [6.29, 2.33, 0.5], [-7.95, 2.33, 0.45]],
    wall: 0.25, // ill.
    base: 'insulator',
    cavities: [[
      [-6.55, -0.65], [5.55, -0.65], [5.55, 1.45], [4.65, 1.45], [4.65, 0.65], [-5.65, 0.65], [-5.65, 1.45], [-6.55, 1.45],
    ]],
    contacts: flip(dpContacts(0.6, 0.35, 0.3)), // height ill.
    insulator: BLACK,
  },
};

// ─── PoweredUSB (origin on the underside of the USB tongue) ───────────────────

const PUSB = 'PoweredUSB Electro/Mechanical Specification v0.8g';
const pusbUsb = (y: number, h: number) => row([1, 2, 3, 4], [-3.5, -1, 1, 3.5], y, 1, h);

const poweredUsb: ConnectorArt = {
  mateOffsetY: 0.1,
  receptacle: {
    label: 'Receptacle', source: `${PUSB}, Fig. 4 (12 V, key position 1)`, fidelity: 'partial',
    caveat: 'The specification marks this drawing "for reference only". The latch and shell flanges are not drawn.',
    outline: box(-6.25, -8.82, 6.25, 2.55, 0.4),
    wall: 0.3, base: 'cavity',
    solids: [
      box(-5.55, -1.84, 5.55, 0, 0.3),
      [[-5, -7.6], [5, -7.6], [5, -3.84], [-2.5, -3.84], [-2.5, -5.44], [-5, -5.44]], // 10.00 × 3.76, 2.50 × 1.60 key
    ],
    contacts: [...pusbUsb(0.24, 0.48), ...row([5, 6, 7, 8], pitched(4, 2.5), -6.52, 1.65, 0.58)],
    insulator: BLACK,
  },
  plug: {
    label: 'Plug', source: `${PUSB}, Fig. 6 and 7`, fidelity: 'partial',
    caveat: 'The specification marks this drawing "for reference only". The latch is not drawn.',
    outline: box(-6.05, -8.78, 6.05, 2.35, 0.5), // 12.10 × 11.13
    wall: 0.3, base: 'insulator',
    cavities: [
      box(-5.685, -3.27, 5.685, 0),
      [[-5.215, -7.8], [5.215, -7.8], [5.215, -5.36], [2.665, -5.36], [2.665, -3.91], [-5.215, -3.91]], // 10.43 × 3.89
    ],
    contacts: [...flip(pusbUsb(0.1, 0.2)), ...flip(row([5, 6, 7, 8], pitched(4, 2.5), -6.62, 1.5, 0.5))],
    insulator: BLACK,
  },
};

// ─── USB-IF internal 20-pin headers (Key-A / Key-B) ───────────────────────────

const FP = 'USB 3.1 Front-Panel Internal Connector and Cable Rev. 1.1';
const FP_TOP = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const FP_BOTTOM = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
const fpContacts = (y: number, w: number, h: number): Contact[] => [
  ...row(FP_TOP, pitched(10, 0.8, -0.2), -y, w, h),
  ...row(FP_BOTTOM, pitched(10, 0.8, 0.2), y, w, h),
];
const fpHeader = (source: string, slot: Polygon, insulator: string) => ({
  label: 'Header', source, fidelity: 'drawing' as const,
  outline: rect(0, 0, 13, 5.45, 0.1), wall: 0, base: 'insulator' as const,
  cavities: [slot], contacts: fpContacts(0.95, 0.3, 0.3), insulator,
});
/** `shape` is given in the header's view and mirrored to the plug's own face. */
const fpPlug = (source: string, shape: Polygon, insulator: string) => ({
  label: 'Plug', source, fidelity: 'partial' as const,
  caveat: 'Mating tongue and end posts only; the shell behind them is not drawn.',
  outline: mirror(shape), wall: 0, base: 'insulator' as const,
  solids: [mirror(shape)], contacts: flip(fpContacts(0.75, 0.38, 0.12)), insulator,
});

const typeEKeyA: ConnectorArt = {
  receptacle: fpHeader(`${FP}, Fig. 2-1`, [
    [-5.6, -1.975], [-4.5, -1.975], [-4.5, -0.875], [3.93, -0.875], [3.93, -1.975], [5.6, -1.975],
    [5.6, 0.98], [5.1, 1.48], [3.93, 1.48], [3.93, 0.875], [-4.5, 0.875], [-4.5, 1.975], [-5.6, 1.975],
  ], BLACK),
  plug: fpPlug(`${FP}, Fig. 2-5`, [
    [-5.5, -1.875], [-4.7, -1.875], [-4.7, -0.8], [4.7, -0.8], [4.7, -1.875], [5.5, -1.875],
    [5.5, 0.535], [4.7, 1.335], [4.7, 0.8], [-4.7, 0.8], [-4.7, 1.875], [-5.5, 1.875],
  ], BLACK),
};

const typeEKeyB: ConnectorArt = {
  receptacle: fpHeader(`${FP}, Fig. 2-3`, [
    [-5.6, -1.975], [-4.5, -1.975], [-4.5, -0.875], [3.93, -0.875], [3.93, -1.975], [4.62, -1.975], [4.62, -2.245], [5.6, -2.245],
    [5.6, 1.44], [3.93, 1.44], [3.93, 0.875], [-4.2, 0.875], [-4.2, 2.245], [-5.6, 2.245],
  ], WHITE),
  plug: fpPlug(`${FP}, Fig. 2-6`, [
    [-5.5, -1.93], [-4.55, -1.93], [-4.55, -0.8], [4.7, -0.8], [4.7, -2.23], [5.5, -2.23],
    [5.5, 0.8], [-4.3, 0.8], [-4.3, 2.14], [-5.5, 2.14],
  ], WHITE),
};

// ─── Motherboard pin headers (top view) ───────────────────────────────────────

const usb2Header: ConnectorArt = {
  receptacle: {
    label: 'Header', source: 'Intel Front Panel I/O Connectivity Design Guide (100 mil pitch, pin 9 keyed)', fidelity: 'partial',
    caveat: 'Pin pitch and layout only; the housing and pin size are illustrative.',
    outline: rect(0, 0, 12.7, 5.08, 0.3), wall: 0, base: 'insulator',
    contacts: [
      ...row([7, 5, 3, 1], pitched(5, 2.54).slice(1), -1.27, 0.64, 0.64),
      ...row([10, 8, 6, 4, 2], pitched(5, 2.54), 1.27, 0.64, 0.64),
    ],
    insulator: BLACK,
  },
};

const usb3Header: ConnectorArt = {
  receptacle: {
    label: 'Header', source: 'Intel USB 3.0 Internal Connector and Cable Specification, Fig. 3-1 and 3-2', fidelity: 'partial',
    caveat: 'Reference outer housing dimensions and pin layout; interior housing and pin shape are illustrative.',
    outline: rect(0, 0, 22.65, 7, 0.3), wall: 0, base: 'insulator',
    cavities: [rect(0, 0, 20.6, 4.6, 0.2)],
    contacts: [
      ...row([19, 18, 17, 16, 15, 14, 13, 12, 11], pitched(10, 2).slice(1), -1, 0.5, 0.5),
      ...row([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], pitched(10, 2), 1, 0.5, 0.5),
    ],
    insulator: BLUE,
  },
};

// ─── Magnetic pogo-pin USB ────────────────────────────────────────────────────

const POGO = 'Multicomp Pro MP009322 / MP009335 datasheet';
const pogoPins = (d: number): Contact[] =>
  row(['VBUS', 'D-', 'D+', 'GND'], pitched(4, 2.54), 0, d, d).map((c) => ({ ...c, round: true }));

const pogo: ConnectorArt = {
  receptacle: {
    label: 'Receptacle', source: `${POGO}, p. 2`, fidelity: 'drawing',
    outline: stadium(25, 7), wall: 0, base: 'insulator',
    cavities: [stadium(19.62, 5)], metal: [circle(-11, 0, 1.2), circle(11, 0, 1.2)],
    contacts: pogoPins(2), insulator: BLACK,
  },
  plug: {
    label: 'Plug', source: `${POGO}, p. 1`, fidelity: 'partial',
    caveat: 'The body around the raised face is trimmed to an even border.',
    outline: stadium(20.82, 6.2), wall: 0, base: 'insulator',
    solids: [stadium(19.22, 4.6)], metal: [circle(-7.31, 0, 3.5), circle(7.31, 0, 3.5)],
    contacts: flip(pogoPins(0.9)), insulator: BLACK,
  },
};

export const otherArt = {
  'mini-displayport': miniDisplayPort,
  displayport: displayPort,
  'powered-usb': poweredUsb,
  'motherboard-usb-type-e-header': typeEKeyA,
  'motherboard-usb-type-e-key-b-header': typeEKeyB,
  'motherboard-usb-2-header': usb2Header,
  'motherboard-usb-3-header': usb3Header,
  'usb-pogo-magnetic': pogo,
} as const satisfies Record<string, ConnectorArt>;
