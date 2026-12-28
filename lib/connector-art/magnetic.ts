/** Reversible charging and accessory interfaces with exposed contacts. */
import type { ConnectorArt, Contact } from './types.ts';
import { estimatedShell, estimatedSurface } from './estimated.ts';
import { circle, pitched, rect, row } from './shapes.ts';
import { flip } from './usb.ts';

function magSafe(receptacle: readonly [number, number], plug: readonly [number, number], pitch: number, source: string): ConnectorArt {
  const contacts = row([1, 2, 3, 4, 5], pitched(5, pitch), 0, pitch * 0.65, pitch * 0.65)
    .map((c) => ({ ...c, w: c.pin === '3' ? c.w * 0.7 : c.w, h: c.pin === '3' ? c.h * 0.7 : c.h, round: true }));
  const art = estimatedSurface(receptacle, plug, contacts, source,
    'Five-contact magnetic interface. Mating-face outline, magnet geometry and contact spacing estimated from the connector family.', 'rectangular');
  return {
    ...art,
    receptacle: { ...art.receptacle!, metal: [rect(0, 0, receptacle[0] * 0.85, receptacle[1] * 0.75, 0.4)] },
    plug: { ...art.plug!, metal: [rect(0, 0, plug[0] * 0.85, plug[1] * 0.75, 0.4)] },
  };
}

const smartContacts: Contact[] = row([1, 2, 3], [-4.97, 0, 4.97], 0, 3.4, 3.4)
  .map((c) => ({ ...c, round: true }));
const smart = estimatedSurface([13.9, 3.96], [13.9, 3.96], smartContacts,
  'Apple iPad Pro 11-inch (4th generation) dimensional drawing, p. 3',
  'Device-side pad diameter and spacing are published; accessory-side pad geometry is estimated.');
// The recesses are individually circular on the device rather than a continuous housing.
const smartConnector: ConnectorArt = {
  ...smart,
  receptacle: {
    ...smart.receptacle!, fidelity: 'partial',
    caveat: 'Contact span and enclosure openings from the Apple iPad drawing; background is a schematic region.',
    metal: [-4.97, 0, 4.97].map((x) => circle(x, 0, 3.96)),
  },
};

const lightningXs = pitched(8, 6.7 * 0.77 / 8);
const lightningRecContacts: Contact[] = row(
  ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8'],
  lightningXs,
  0.62,
  0.34,
  0.22,
);
const lightningPlugBottom: Contact[] = flip(
  row(['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8'], lightningXs, 0.58, 0.34, 0.2),
);
// Reverse face is rotated 180° around the plug axis so either orientation mates with C1–C8.
const lightningPlugTop: Contact[] = row(
  ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8'],
  lightningXs,
  -0.58,
  0.34,
  0.2,
);
const lightningBase = estimatedShell([7, 1.75], [6.7, 1.5], [8],
  'Apple Accessory Design Guidelines and commonly reported Lightning blade dimensions',
  'Standard 8-contact single-sided receptacle (contacts along one wall); the 2015–2017 iPad Pro used a 16-contact double-sided receptacle for USB 3.0. Blade and receptacle geometry estimated.', 'rounded');
const lightningPair: ConnectorArt = {
  ...lightningBase,
  receptacle: {
    ...lightningBase.receptacle!,
    solids: [],
    contacts: lightningRecContacts,
  },
  plug: {
    ...lightningBase.plug!,
    cavities: [],
    contacts: [...lightningPlugBottom, ...lightningPlugTop],
    caveat: 'Double-sided reversible blade with 8 pads on both top and bottom faces (16 pads total) so either orientation mates with the receptacle’s 8 contacts. Blade geometry estimated.',
  },
};

const surfaceXs = pitched(20, 22 * 0.8 / 20);
const surfaceTopIds = Array.from({ length: 20 }, (_, i) => `C${i + 1}`);
const surfaceBotIds = Array.from({ length: 20 }, (_, i) => `C${i + 21}`);
const surfaceRecPins: Contact[] = [
  ...row(surfaceTopIds, surfaceXs, -1.52, 0.48, 0.42),
  ...row(surfaceBotIds, surfaceXs, 1.52, 0.48, 0.42),
];
const surfacePlugPins: Contact[] = flip([
  ...row(surfaceTopIds, surfaceXs, -1.42, 0.48, 0.4),
  ...row(surfaceBotIds, surfaceXs, 1.42, 0.48, 0.4),
]);
const surface = estimatedShell([23, 4.1], [22.5, 3.8], [20, 20],
  'Surface Pro 3 dock teardown (40-position Surflink); Surface Dock 2 product FAQ',
  'Reversible 40-contact slot receptacle (20 contacts along top and bottom walls) mating with a solid double-sided blade plug; charging-only cables may populate 12 contacts. Dimensions and pitch estimated.', 'rounded');

export const magneticArt = {
  'apple-lightning': lightningPair,
  'apple-smart-connector': smartConnector,
  'magsafe-1': magSafe([12.8, 5.25], [12.5, 5], 1.8, 'Apple MagSafe Power Adapter guide; third-party connector measurements'),
  'magsafe-2': magSafe([16.1, 3.5], [15.8, 3.2], 2.25, 'Apple MagSafe 2 guide; third-party charging connector measurements'),
  'magsafe-3': magSafe([17.8, 3.3], [17.5, 3], 2.5, 'Apple MacBook Pro 2021 quick start guide; third-party MagSafe 3 measurements'),
  'surface-connect': {
    ...surface,
    receptacle: { ...surface.receptacle!, solids: [], contacts: surfaceRecPins },
    plug: { ...surface.plug!, cavities: [], contacts: surfacePlugPins },
  },
} satisfies Record<string, ConnectorArt>;
