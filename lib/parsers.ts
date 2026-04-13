export function parseSpeedGbps(s: string): number {
  const g = s.match(/(\d+(?:\.\d+)?)\s*Gbps/);
  if (g) return parseFloat(g[1]);
  const m = s.match(/(\d+(?:\.\d+)?)\s*Mbps/);
  if (m) return parseFloat(m[1]) / 1000;
  return 0;
}

export function parsePowerWatts(s: string): number {
  const m = s.match(/(\d+(?:\.\d+)?)\s*W/);
  return m ? parseFloat(m[1]) : 0;
}

export function parseAmperage(s: string): number {
  const mA = s.match(/(\d+(?:\.\d+)?)\s*mA/);
  if (mA) return parseFloat(mA[1]) / 1000;
  const a = s.match(/(\d+(?:\.\d+)?)\s*A/);
  return a ? parseFloat(a[1]) : 0;
}

export function parseVoltage(s: string): number {
  const m = s.match(/(\d+(?:\.\d+)?)\s*V/);
  return m ? parseFloat(m[1]) : 0;
}

/** Extract the highest voltage value from a voltages string like "5V, 9V, 15V, 20V". */
export function parseMaxVoltage(s: string): number {
  const matches = [...s.matchAll(/(\d+(?:\.\d+)?)\s*V/g)];
  return matches.reduce((max, m) => Math.max(max, parseFloat(m[1])), 0);
}

export function formatWatts(w: number): string {
  return Number.isInteger(w) ? `${w}W` : `${w.toFixed(1)}W`;
}
