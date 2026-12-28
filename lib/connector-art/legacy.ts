/** Proprietary phone, PDA, camera and dock mating faces. */
import type { ConnectorArt, Contact } from './types.ts';
import { estimatedShell, estimatedSurface, contactRows } from './estimated.ts';
import { row, pitched } from './shapes.ts';
import { usbArt } from './usb.ts';

const tta = estimatedShell([16.3, 3], [15.8, 2.6], [12, 12],
  'TTA 24-pin standardization presentation and signal assignments',
  'Socket envelope is published; plug dimensions, contact pitch, shell and row placement are estimated.');

const mini = usbArt['usb-mini-b-2'];
const emu: ConnectorArt = {
  ...mini,
  receptacle: mini.receptacle && {
    ...mini.receptacle, source: 'USB Mini-B ECN, Fig. 6-11; Motorola RAZR V3 developer reference',
    caveat: 'Early five-contact Mini-B EMU version; Motorola uses the ID contact for accessory detection.',
  },
  plug: mini.plug && {
    ...mini.plug, source: 'USB Mini-B ECN, Fig. 6-15; Motorola RAZR V3 developer reference',
    caveat: 'Early five-contact Mini-B EMU version.',
  },
};

const palmUniversal = estimatedSurface([24, 4.5], [23, 4],
  contactRows([16], [22, 3.5]), 'Palm m500 series 16-pin connector signals, p. 3',
  'Sixteen contact positions documented; width, height, latch and pitch estimated from the PDA connector form factor.', 'rectangular');

// Athena has a separate three-contact power section, thirteen data pads and two shields.
const palmMultiContacts: Contact[] = [
  ...row(['3', '2', '1'], [-9.6, -8.3, -7], 0, 0.75, 1.25),
  ...row(['18', ...Array.from({ length: 13 }, (_, i) => 17 - i), '4'], pitched(15, 0.82, 2), 0, 0.43, 1.15),
];

const palmMulti = estimatedSurface([25, 4.6], [24, 4.2], palmMultiContacts,
  'Palm OS Platform Developer Guide, Multi-Connector pinout, pp. 266–267',
  'Separate charging and data sections follow the documented contact groups. Overall dimensions, pitch and latch are estimated.', 'rectangular');

export const legacyArt = {
  'tta-24-pin': tta,
  'samsung-24-pin': {
    receptacle: { ...tta.receptacle!, source: 'Shared TTA 24-pin layout and Samsung phone pinouts', caveat: 'Estimated TTA-style Samsung receptacle; model-specific shell and contact pitch may differ.' },
    plug: { ...tta.plug!, source: 'Shared TTA 24-pin layout and Samsung phone pinouts', caveat: 'Estimated TTA-style Samsung plug; model-specific shell and contact pitch may differ.' },
  },
  'palm-universal-connector': palmUniversal,
  'palm-multi-connector': palmMulti,
  'nokia-pop-port': estimatedSurface([19, 4.4], [18.5, 4],
    contactRows([14], [17, 3.5]), 'Nokia 9300 service manual, system connector; AllPinouts 14-pin diagram',
    'Contact count and single-row arrangement documented; dimensions, end catches and contact pitch estimated.', 'rectangular'),
  'apple-dock-30-pin': estimatedShell([22, 2.7], [21.5, 2.4], [30],
    'Apple iPhone 4/4s recycling guide; ELABGUY Apple 30-pin connector drawing',
    'Single-row 30-contact strip along one face of the tongue; mating shell dimensions and contact pitch estimated separately from the reported external cable body.', 'rectangular'),
  'nikon-uc-e6': estimatedShell([6.2, 2.6], [5.9, 2.3], [8],
    'Nikon Coolpix 3100 manual; UC-E6 8-pin pinout',
    'Eight contacts documented; small keyed camera connector outline, pitch and dimensions estimated.', 'keyed'),
  'motorola-emu': emu,
  'sony-ericsson-fast-port': estimatedSurface([20, 5], [19, 4.4], contactRows([12], [18, 3.8]),
    'Sony Ericsson K750 white paper; FastPort reference dimensions',
    'Nominal phone-side envelope commonly reported; twelve-contact strip, plug width and latch details are estimated.', 'rectangular'),
  'lg-18-pin': estimatedShell([12.8, 3.2], [12.4, 2.9], [18],
    'LG KP502/KP550 service manual, 18-pin MMI',
    'Eighteen contacts documented; shell, pitch, row arrangement and dimensions estimated.', 'keyed'),
  'samsung-18-pin': estimatedShell([13, 3.4], [12.6, 3.1], [18],
    'Samsung D500 service manual; 18-pin phone pinouts',
    'Representative 18-contact phone connector. Dimensions and keying estimated; variants exist.', 'keyed'),
  'samsung-20-pin': estimatedShell([10.8, 2.6], [10.4, 2.3], [10, 10],
    'Samsung B2100 service manual and Samsung D800 20-pin pinouts',
    'Twenty contacts reported; shell size, row arrangement and contact pitch estimated.', 'rectangular'),
  'htc-extusb': estimatedShell([6.9, 3.1], [6.55, 2.8], [5, 6],
    'HTC Touch/Diamond manuals and ExtUSB pinout',
    'Mini-B-compatible opening used as size reference; asymmetric shell and eleven-contact placement are approximate.', 'asymmetric'),
  'olympus-12-pin': estimatedShell([7.5, 2.8], [7.15, 2.5], [6, 6],
    'Olympus E-PL1 manual, CB-USB6; twelve-pin replacement cable references',
    'Twelve contacts reported; small camera connector shell, rows and pitch estimated.', 'keyed'),
  'samsung-galaxy-tab-30-pin': estimatedShell([23, 3.1], [22.5, 2.8], [15, 15],
    'Samsung Galaxy Tab P1000 user manual; 30-pin dock connector pinout',
    'Thirty contacts documented; shell and contact placement estimated. Samsung-specific keying is schematic.', 'rectangular'),
  'samsung-11-pin-micro-usb': estimatedShell([6.9, 1.85], [6.65, 1.65], [11],
    'Samsung 11-pin MHL cable datasheet and interleaved-contact pinout',
    'Micro-B-compatible envelope; interleaved contact strip shown schematically. Proprietary plug tolerances estimated.', 'keyed'),
  'sony-multi-port': estimatedShell([6.9, 1.85], [6.65, 1.65], [5, 10],
    'Sony Multi/Micro USB Terminal manual; 15-pin Multi Terminal pinout',
    'Micro-B-compatible envelope and 15 contacts; additional contact layer and pitch estimated.', 'keyed'),
  'pdmi': estimatedShell([22, 2.5], [21.5, 2.2], [15, 15],
    'ANSI/CEA-2017-A preview and published approximate PDMI size',
    'Published nominal receptacle width and height; plug dimensions and thirty-contact placement estimated.'),
} satisfies Record<string, ConnectorArt>;
