import type { ConnectorArt, ConnectorView, Contact, Polygon } from './types.ts';
import { mirror, pitched, rect, row, stadium, symmetric } from './shapes.ts';
import { flip } from './usb.ts';

const BLACK = '#3A3F47';

type FaceShape = 'rectangular' | 'rounded' | 'keyed' | 'asymmetric';
type Size = readonly [width: number, height: number];

function face([w, h]: Size, shape: FaceShape): Polygon {
  if (shape === 'rounded') return stadium(w, h);
  if (shape === 'asymmetric') {
    return [
      [-w / 2, -h / 2, 0.15], [w / 2, -h / 2, 0.15], [w / 2, h * 0.13, 0.15],
      [w / 2 - h * 0.3, h / 2, 0.12], [-w / 2, h / 2, 0.15],
    ];
  }
  if (shape === 'keyed') {
    return symmetric([[w / 2, -h / 2, 0.15], [w / 2, h * 0.12, 0.15], [w / 2 - h * 0.25, h / 2, 0.15]]);
  }
  return rect(0, 0, w, h, Math.min(h * 0.14, 0.45));
}

/** Schematic contact positions; C labels indicate positions rather than a verified pinout. */
export function contactRows(counts: readonly number[], [w, h]: Size): Contact[] {
  let offset = 0;
  return counts.flatMap((count, i) => {
    const pitch = w * 0.77 / Math.max(count, 1);
    const pins = Array.from({ length: count }, (_, j) => `C${offset + j + 1}`);
    offset += count;
    const spacing = h * 0.54 / counts.length;
    return row(pins, pitched(count, pitch), (i - (counts.length - 1) / 2) * spacing,
      Math.min(pitch * 0.53, h * 0.23), Math.min(h * 0.23, spacing * 0.7));
  });
}

/** Approximate shell, internal tongue and matching plug drawn from a reported family/form factor. */
export function estimatedShell(
  receptacleSize: Size, plugSize: Size, rows: readonly number[], source: string, caveat: string,
  shape: FaceShape = 'rectangular',
): ConnectorArt {
  const [w, h] = plugSize;
  const contacts = contactRows(rows, plugSize);
  const common = { source, fidelity: 'estimated' as const, caveat, insulator: BLACK };
  return {
    receptacle: {
      ...common, label: 'Receptacle', outline: face(receptacleSize, shape),
      wall: Math.min(h * 0.1, 0.35), base: 'cavity',
      solids: [face([w * 0.83, h * 0.63], shape)], contacts,
    },
    plug: {
      ...common, label: 'Plug', outline: mirror(face(plugSize, shape)),
      wall: Math.min(h * 0.1, 0.35), base: 'insulator',
      cavities: [mirror(face([w * 0.88, h * 0.72], shape))], contacts: flip(contacts),
    },
  };
}

/** Pad-to-pad and spring-contact interfaces do not have an insertion fit. */
export function estimatedSurface(
  receptacleSize: Size, plugSize: Size, contacts: readonly Contact[], source: string, caveat: string,
  shape: FaceShape = 'rounded',
): ConnectorArt {
  const common = { source, fidelity: 'estimated' as const, caveat, insulator: BLACK };
  const surface = (label: string, size: Size, pins: readonly Contact[]): ConnectorView => ({
    ...common, label, outline: face(size, shape), wall: 0, base: 'insulator', contacts: pins,
  });
  return {
    mating: 'surface',
    receptacle: surface('Receptacle', receptacleSize, contacts),
    plug: surface('Plug', plugSize, flip(contacts)),
  };
}
