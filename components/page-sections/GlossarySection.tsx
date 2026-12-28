const entries = [
  { abbrev: 'Gbps', full: 'Gigabits per second', description: 'Data-transfer speed. 1 Gbps = 125 MB/s.' },
  { abbrev: 'Mbps', full: 'Megabits per second', description: 'Data-transfer speed. 1 Mbps = 1,000 Kbps.' },
  { abbrev: 'W', full: 'Watts', description: 'Power. Equal to Volts × Amps. Higher wattage = faster charging.' },
  { abbrev: 'V', full: 'Volts', description: 'Electrical potential. USB default is 5 V; USB PD can negotiate up to 48 V (EPR).' },
  { abbrev: 'A', full: 'Amps (Amperes)', description: 'Electrical current. More amps at the same voltage means more watts.' },
  { abbrev: 'mA', full: 'Milliamps', description: '1/1,000 of an Amp. Used for small currents (e.g. USB 2.0 = 500 mA = 0.5 A).' },
  { abbrev: 'VBUS', full: 'USB Power Bus', description: 'The main power rail carrying 5 V default or negotiated USB PD voltage (up to 48 V).' },
  { abbrev: 'CC (CC1 / CC2)', full: 'Configuration Channel', description: 'USB-C pins used to detect plug attach and orientation, advertise 5 V current via Rp/Rd resistors, and carry USB PD messages.' },
  { abbrev: 'VCONN', full: 'Cable Accessory Power', description: '5 V power supplied by the Source on the unused CC pin to power active cables and e-Marker chips.' },
  { abbrev: 'e-Marker', full: 'Electronically Marked Cable', description: 'Chip inside a USB-C cable that reports its current (3 A / 5 A / 240 W) and data speed rating over VCONN/CC.' },
  { abbrev: 'SBU', full: 'Sideband Use', description: 'USB-C low-speed auxiliary pins (SBU1/SBU2) used for DisplayPort AUX, USB4 sideband, or audio/debug modes.' },
  { abbrev: 'PD', full: 'Power Delivery', description: 'The open USB standard for negotiated fast charging over USB-C.' },
  { abbrev: 'SPR', full: 'Standard Power Range', description: 'USB PD operating range up to 100 W (20 V × 5 A).' },
  { abbrev: 'EPR', full: 'Extended Power Range', description: 'USB PD 3.1+ range up to 240 W (48 V × 5 A).' },
  { abbrev: 'PPS', full: 'Programmable Power Supply', description: 'Optional USB PD 3.0+ mode allowing fine-grained 20 mV voltage steps (3.3–21 V) for cooler, faster charging.' },
  { abbrev: 'AVS', full: 'Adjustable Voltage Supply', description: 'USB PD 3.1/3.2 mode providing 100 mV voltage steps across SPR (9–20 V) and EPR (15–48 V).' },
  { abbrev: 'BC', full: 'Battery Charging', description: 'Early USB charging spec (BC 1.2) allowing up to 1.5 A without data negotiation.' },
  { abbrev: 'Gen', full: 'Generation', description: 'Speed tier within a USB version — e.g. USB 3.2 Gen 2 = 10 Gbps.' },
  { abbrev: 'x1 / x2', full: 'Single / Dual lane', description: 'Number of data lanes. x2 doubles bandwidth — e.g. Gen 2×2 = 2 × 10 Gbps = 20 Gbps.' },
  { abbrev: 'USB4', full: 'USB4 Architecture', description: 'Packet-switched USB-C tunnel fabric based on Thunderbolt 3, multiplexing USB 3.x, DisplayPort, and PCIe up to 80/120 Gbps.' },
  { abbrev: 'Alt Mode', full: 'Alternative Mode', description: 'USB-C feature to carry non-USB signals (DisplayPort, HDMI, Thunderbolt) over the same connector.' },
  { abbrev: 'DP', full: 'DisplayPort', description: 'Video/audio standard commonly tunnelled over USB-C via Alt Mode.' },
  { abbrev: 'TB', full: 'Thunderbolt', description: 'Intel protocol tunnelled over USB-C, combining PCIe + DisplayPort + USB data.' },
  { abbrev: 'QC', full: 'Quick Charge', description: 'Qualcomm proprietary fast-charge protocol, common on Android devices.' },
  { abbrev: 'AFC', full: 'Adaptive Fast Charging', description: 'Samsung proprietary fast-charge protocol.' },
  { abbrev: 'SFC', full: 'Super Fast Charging', description: 'Samsung USB PD PPS fast-charge branding (25 W for SFC, 45 W for SFC 2.0).' },
  { abbrev: 'SCP', full: 'Super Charge Protocol', description: 'Huawei proprietary fast-charge protocol.' },
  { abbrev: 'VOOC / SuperVOOC', full: 'Voltage Open Loop Multi-step Constant-current Charging', description: 'OPPO proprietary fast-charge protocol; original VOOC uses high current at 5 V, while SuperVOOC uses dual-cell series charging at 10–20 V.' },
];

export const GLOSSARY_COUNT = entries.length;

export function countGlossaryMatches(query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return entries.length;
  return entries.filter(
    (e) =>
      e.abbrev.toLowerCase().includes(q) ||
      e.full.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q),
  ).length;
}

export default function GlossarySection({ query = '' }: { query?: string }) {
  const q = query.trim().toLowerCase();
  const visible = q
    ? entries.filter(
        (e) =>
          e.abbrev.toLowerCase().includes(q) ||
          e.full.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q),
      )
    : entries;

  if (visible.length === 0) {
    return <p className="text-sm text-dim py-2">No glossary terms match &ldquo;{query.trim()}&rdquo;.</p>;
  }

  return (
    <div className="flex flex-col divide-y divide-divider">
      {visible.map((e) => (
        <div key={e.abbrev} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 py-2">
          <div className="sm:w-[140px] shrink-0 text-sm sm:text-data font-bold text-accent font-mono">
            {e.abbrev}
          </div>
          <div className="sm:flex-[2] min-w-0 text-sm sm:text-data font-semibold text-main">
            {e.full}
          </div>
          <div className="sm:flex-[3] min-w-0 text-sm sm:text-data text-subtitle leading-[1.4]">
            {e.description}
          </div>
        </div>
      ))}
    </div>
  );
}
