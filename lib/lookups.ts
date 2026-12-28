import type { Connector, DataProtocol, PowerProtocol, AlternativeMode } from '@/data/types';
import { dataProtocols, proprietaryDataProtocols } from '@/data/dataProtocols';
import { powerProtocols, proprietaryPowerProtocols } from '@/data/powerProtocols';
import { alternativeModes } from '@/data/alternativeModes';

/** Returns the highest-generation DataProtocol that supports this connector. */
export function maxDataSpecFor(conn: Connector): DataProtocol | undefined {
  let best: DataProtocol | undefined;
  for (const s of dataProtocols) {
    if (s.compatibleConnectors.includes(conn)) best = s;
  }
  return best;
}

/** Returns all DataProtocols that support this connector. */
export function allDataSpecsFor(conn: Connector): DataProtocol[] {
  return dataProtocols.filter((s) => s.compatibleConnectors.includes(conn));
}

/** Returns the highest-tier PowerProtocol (standard only) that supports this connector. */
export function maxPdSpecFor(conn: Connector): PowerProtocol | undefined {
  let best: PowerProtocol | undefined;
  for (const s of powerProtocols) {
    if (s.compatibleConnectors.includes(conn)) best = s;
  }
  return best;
}

/** Returns all standard PowerProtocols that support this connector. */
export function allPdSpecsFor(conn: Connector): PowerProtocol[] {
  return powerProtocols.filter((s) => s.compatibleConnectors.includes(conn));
}

/** Returns all proprietary DataProtocols that support this connector. */
export function allProprietaryDataSpecsFor(conn: Connector): DataProtocol[] {
  return proprietaryDataProtocols.filter((s) => s.compatibleConnectors.includes(conn));
}

/** Returns all proprietary PowerProtocols that support this connector. */
export function allProprietaryPdSpecsFor(conn: Connector): PowerProtocol[] {
  return proprietaryPowerProtocols.filter((s) => s.compatibleConnectors.includes(conn));
}

/** Returns all AlternativeModes for this connector. All alt modes are USB Type-C only. */
export function altModesFor(conn: Connector): AlternativeMode[] {
  return conn.name === 'USB Type-C' ? alternativeModes : [];
}
