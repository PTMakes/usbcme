import type { ConnectorArt } from './types.ts';
import { otherArt } from './other.ts';
import { usbArt } from './usb.ts';
import { legacyArt } from './legacy.ts';
import { magneticArt } from './magnetic.ts';
import { miscArt } from './misc.ts';

/** Connector id (data/connectors.ts) → documented or estimated mating geometry. */
export const connectorArt: Readonly<Record<string, ConnectorArt>> = {
  ...usbArt, ...otherArt, ...legacyArt, ...magneticArt, ...miscArt,
};
