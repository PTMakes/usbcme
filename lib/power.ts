import type { PowerProtocol } from '@/data/types';
import { formatWatts, parseAmperage, parseMaxVoltage } from './parsers';

export function protocolWatts(p: PowerProtocol): number {
  // Rounding removes float noise such as 5 × 0.9 = 4.5000000000000004.
  if (p.maxWatts === null) return 0;
  return p.maxWatts ?? Math.round(parseMaxVoltage(p.voltages) * parseAmperage(p.maxAmperage) * 10) / 10;
}

export function formatProtocolWatts(p: PowerProtocol): string {
  return p.maxWatts === null ? 'Unpublished' : formatWatts(protocolWatts(p));
}

/** "20V × 5A = 100W", or just "120W" when the volts and amps don't multiply to the limit. */
export function describePower(p: PowerProtocol): string {
  if (p.maxWatts === null) return 'Unpublished';
  const volts = parseMaxVoltage(p.voltages);
  const amps = parseAmperage(p.maxAmperage);
  const watts = protocolWatts(p);
  const agrees = volts > 0 && amps > 0 && Math.round(volts * amps) === Math.round(watts);
  return agrees ? `${volts}V × ${p.maxAmperage} = ${formatWatts(watts)}` : formatWatts(watts);
}
