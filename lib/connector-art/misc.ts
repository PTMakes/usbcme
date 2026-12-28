import type { ConnectorArt, Contact } from './types.ts';
import { estimatedShell } from './estimated.ts';
import { circle, pitched, rect, row } from './shapes.ts';
import { flip } from './usb.ts';
import { otherArt } from './other.ts';

const xbox = estimatedShell([13.5, 8], [13, 7.5], [5],
  'Hacking the Xbox, Fig. F-2 — five-contact console connector',
  'Five contact positions documented; proprietary keyed console shell and mating dimensions estimated.', 'keyed');

const breakaway = estimatedShell([12, 9], [11.5, 8.5], [2, 2],
  'Xbox 360 wired controller manual and four-contact breakaway cable references',
  'Inline breakaway shape, four-contact layout and dimensions estimated.', 'rounded');

const headerSource = 'Typical motherboard 2 × 5, 2.54 mm pin header; pre-standard board layouts vary';
const earlyHeaderPins = [
  ...row([9, 7, 5, 3, 1], pitched(5, 2.54), -1.27, 0.64, 0.64),
  ...row([10, 8, 6, 4, 2], pitched(5, 2.54), 1.27, 0.64, 0.64),
];
const earlyHeader = {
  label: 'Header', source: headerSource, fidelity: 'estimated' as const,
  caveat: 'Representative unkeyed pin header; pin assignment and body geometry varied with motherboard.',
  outline: rect(0, 0, 12.7, 5.08, 0.3), wall: 0, base: 'insulator' as const,
  contacts: earlyHeaderPins, insulator: '#3A3F47',
};

function cableSocket(header: NonNullable<ConnectorArt['receptacle']>, width: number, height: number): ConnectorArt {
  const contacts = flip(header.contacts);
  return {
    mating: 'header',
    receptacle: header,
    plug: {
      label: 'Plug', source: header.source, fidelity: 'estimated',
      caveat: 'Cable-side socket envelope and contact recesses estimated from the mating header.',
      outline: rect(0, 0, width, height, 0.3), wall: 0, base: 'insulator',
      cavities: contacts.map((c) => rect(c.x, c.y, c.w + 0.3, c.h + 0.3, 0.08)),
      contacts, insulator: header.insulator,
    },
  };
}

// Circular A-coded M12: representative four-pin arrangement, 12 mm coupling thread.
const m12Pins: Contact[] = [
  { pin: '1', x: -1.8, y: -1.8, w: 0.9, h: 0.9, round: true },
  { pin: '2', x: 1.8, y: -1.8, w: 0.9, h: 0.9, round: true },
  { pin: '3', x: 1.8, y: 1.8, w: 0.9, h: 0.9, round: true },
  { pin: '4', x: -1.8, y: 1.8, w: 0.9, h: 0.9, round: true },
];
const m12Source = 'Würth Elektronik M12 A-coded USB application note and connector datasheets';
const m12Note = 'Nominal M12 × 1 coupling thread. Representative four-contact insert, contact pitch and key size are estimated; USB wiring varies.';
const m12: ConnectorArt = {
  receptacle: {
    label: 'Receptacle', source: m12Source, fidelity: 'estimated', caveat: m12Note,
    outline: circle(0, 0, 12), wall: 0, base: 'cavity', solids: [circle(0, 0, 7.8)],
    contacts: m12Pins, metal: [rect(0, -4.05, 1.3, 0.7, 0.08)], insulator: '#3A3F47',
  },
  plug: {
    label: 'Plug', source: m12Source, fidelity: 'estimated', caveat: m12Note,
    outline: circle(0, 0, 11.7), wall: 0.5, base: 'insulator', cavities: [circle(0, 0, 8.1)],
    contacts: flip(m12Pins), insulator: '#3A3F47',
  },
};

const esataShell = estimatedShell([15, 5.1], [14.5, 4.7], [7, 4],
  'Delock eSATAp + USB receptacle datasheet; eSATA and USB contact arrangements',
  'Representative dual-power combo interface; mating opening and plug dimensions, keyed tongue and contact placement estimated.', 'rectangular');

// SATA and USB use separate contact groups, with side contacts on dual-power variants.
const esataContacts = [
  ...row(['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'], pitched(7, 1.1), -0.75, 0.5, 0.32),
  ...row(['U1', 'U2', 'U3', 'U4'], [-3.5, -1, 1, 3.5], 0.75, 0.85, 0.45),
  ...row(['P1', 'P2'], [-6.1, 6.1], 0, 0.65, 1.2),
];
const esata: ConnectorArt = {
  receptacle: { ...esataShell.receptacle!, contacts: esataContacts },
  plug: { ...esataShell.plug!, contacts: flip(esataContacts) },
};

const gpmi = estimatedShell([20, 6], [19.5, 5.5], [],
  'HiSilicon GPMI overview and Type-B product imagery',
  'Illustrative reversible Type-B envelope, dimensions and internal tongue estimated. Contact count and pin layout are unpublished.', 'rounded');

const superMhl = estimatedShell([16, 4.2], [15.6, 3.8], [16, 16],
  'MHL Consortium superMHL white paper, p. 7',
  '32 contacts and reversibility published; mating dimensions, contact grouping and pitch estimated.', 'rounded');

export const miscArt = {
  'motherboard-usb-1-1-header': cableSocket(earlyHeader, 13, 5.4),
  'motherboard-usb-2-header': cableSocket(otherArt['motherboard-usb-2-header'].receptacle!, 13.1, 5.4),
  'motherboard-usb-3-header': cableSocket(otherArt['motherboard-usb-3-header'].receptacle!, 20.65, 5.2),
  'xbox-controller-port': xbox,
  'xbox-360-breakaway': breakaway,
  'esatap': esata,
  'gpmi-type-b': gpmi,
  'supermhl': superMhl,
  'm12-usb': m12,
} satisfies Record<string, ConnectorArt>;
