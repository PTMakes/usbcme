import type { Connector, DataProtocol, PowerProtocol } from '@/data/types';
import { dataProtocols, proprietaryDataProtocols } from '@/data/dataProtocols';
import { powerProtocols, proprietaryPowerProtocols } from '@/data/powerProtocols';
import { parseSpeedGbps } from './parsers';
import { protocolWatts } from './power';

/** Returns the highest-speed standard DataProtocol that supports this connector. */
export function maxDataSpecFor(conn: Connector): DataProtocol | undefined {
  let best: DataProtocol | undefined;
  let bestSpeed = -1;
  for (const s of dataProtocols) {
    if (!s.compatibleConnectors.includes(conn)) continue;
    const speed = parseSpeedGbps(s.maxDataSpeed);
    if (!best || speed >= bestSpeed) {
      best = s;
      bestSpeed = speed;
    }
  }
  return best;
}

/** Returns all DataProtocols that support this connector. */
export function allDataSpecsFor(conn: Connector): DataProtocol[] {
  return dataProtocols.filter((s) => s.compatibleConnectors.includes(conn));
}

/** Returns the highest-wattage standard PowerProtocol that supports this connector. */
export function maxPdSpecFor(conn: Connector): PowerProtocol | undefined {
  let best: PowerProtocol | undefined;
  let bestWatts = -1;
  for (const s of powerProtocols) {
    if (!s.compatibleConnectors.includes(conn)) continue;
    const watts = protocolWatts(s);
    if (!best || watts >= bestWatts) {
      best = s;
      bestWatts = watts;
    }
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
