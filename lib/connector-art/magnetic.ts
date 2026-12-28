/** Reversible charging and accessory interfaces with exposed contacts. */
import type { ConnectorArt, Contact } from './types.ts';
import { contactRows, estimatedShell, estimatedSurface } from './estimated.ts';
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

const lightning = estimatedShell([7, 1.75], [6.7, 1.5], [8],
  'Apple Accessory Design Guidelines and commonly reported Lightning blade dimensions',
  'Eight contacts on the facing side; the reversible plug has a second set of eight pads on its opposite face. Blade and receptacle geometry estimated.', 'rounded');
// Lightning has a solid exposed blade and two equivalent sets of pads; the front
// view represents one mating contact row schematically.
const lightningPair: ConnectorArt = {
  ...lightning,
  receptacle: { ...lightning.receptacle!, solids: [] },
  plug: { ...lightning.plug!, cavities: [] },
};

const surfacePins = contactRows([20, 20], [22, 3.5]);
const surface = estimatedShell([23, 4.1], [22.5, 3.8], [20, 20],
  'Surface Pro 3 dock teardown (40-position Surflink); Surface Dock 2 product FAQ',
  'Dock connector shown with forty contact positions; charging-only cable may populate twelve. Mating tab size and contact layout estimated separately from cable drum dimensions.', 'rounded');

export const magneticArt = {
  'apple-lightning': lightningPair,
  'apple-smart-connector': smartConnector,
  'magsafe-1': magSafe([12.8, 5.25], [12.5, 5], 1.8, 'Apple MagSafe Power Adapter guide; third-party connector measurements'),
  'magsafe-2': magSafe([16.1, 3.5], [15.8, 3.2], 2.25, 'Apple MagSafe 2 guide; third-party charging connector measurements'),
  'magsafe-3': magSafe([17.8, 3.3], [17.5, 3], 2.5, 'Apple MacBook Pro 2021 quick start guide; third-party MagSafe 3 measurements'),
  'surface-connect': {
    ...surface,
    receptacle: { ...surface.receptacle!, contacts: surfacePins },
    plug: { ...surface.plug!, contacts: flip(surfacePins) },
  },
} satisfies Record<string, ConnectorArt>;
