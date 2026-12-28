import type { ConnectorArt } from './types.ts';
import { otherArt } from './other.ts';
import { usbArt } from './usb.ts';

/** Connector id (data/connectors.ts) → measured geometry. Connectors without a published drawing are absent. */
export const connectorArt: Readonly<Record<string, ConnectorArt>> = { ...usbArt, ...otherArt };
