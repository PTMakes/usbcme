const entries = [
  { abbrev: 'Gbps', full: 'Gigabits per second', description: 'Data-transfer speed. 1 Gbps = 1,000 Mbps = 1 billion bits/s.' },
  { abbrev: 'Mbps', full: 'Megabits per second', description: 'Data-transfer speed. 1 Mbps = 1,000 Kbps.' },
  { abbrev: 'W', full: 'Watts', description: 'Power. Equal to Volts × Amps. Higher wattage = faster charging.' },
  { abbrev: 'V', full: 'Volts', description: 'Electrical potential. USB default is 5 V; USB PD can negotiate up to 48 V (EPR).' },
  { abbrev: 'A', full: 'Amps (Amperes)', description: 'Electrical current. More amps at the same voltage means more watts.' },
  { abbrev: 'mA', full: 'Milliamps', description: '1/1,000 of an Amp. Used for small currents (e.g. USB 2.0 = 500 mA = 0.5 A).' },
  { abbrev: 'PD', full: 'Power Delivery', description: 'The open USB standard for negotiated fast charging over USB-C.' },
  { abbrev: 'SPR', full: 'Standard Power Range', description: 'USB PD operating range up to 100 W (20 V × 5 A).' },
  { abbrev: 'EPR', full: 'Extended Power Range', description: 'USB PD 3.1 range up to 240 W (48 V × 5 A).' },
  { abbrev: 'BC', full: 'Battery Charging', description: 'Early USB charging spec (BC 1.2) allowing up to 1.5 A without data negotiation.' },
  { abbrev: 'Gen', full: 'Generation', description: 'Speed tier within a USB version — e.g. USB 3.2 Gen 2 = 10 Gbps.' },
  { abbrev: 'x1 / x2', full: 'Single / Dual lane', description: 'Number of data lanes. x2 doubles bandwidth — e.g. Gen 2×2 = 2 × 10 Gbps = 20 Gbps.' },
  { abbrev: 'Alt Mode', full: 'Alternative Mode', description: 'USB-C feature to carry non-USB signals (DisplayPort, HDMI, Thunderbolt) over the same connector.' },
  { abbrev: 'DP', full: 'DisplayPort', description: 'Video/audio standard commonly tunnelled over USB-C via Alt Mode.' },
  { abbrev: 'TB', full: 'Thunderbolt', description: 'Intel protocol tunnelled over USB-C, combining PCIe + DisplayPort + USB data.' },
  { abbrev: 'QC', full: 'Quick Charge', description: 'Qualcomm proprietary fast-charge protocol, common on Android devices.' },
  { abbrev: 'AFC', full: 'Adaptive Fast Charging', description: 'Samsung proprietary fast-charge protocol.' },
  { abbrev: 'SFC', full: 'Super Fast Charging', description: 'Samsung proprietary protocol, successor to AFC, up to 45 W.' },
  { abbrev: 'SCP', full: 'Super Charge Protocol', description: 'Huawei proprietary fast-charge protocol.' },
  { abbrev: 'VOOC / SuperVOOC', full: 'Voltage Open Loop Multi-step Constant-current Charging', description: 'OPPO proprietary fast-charge protocol, charges at high current rather than high voltage.' },
];

export default function GlossarySection() {
  return (
    <div className="flex flex-col">
      {entries.map((e) => (
        <div key={e.abbrev} className="flex items-start gap-2 py-[5px]">
          <div className="w-[120px] shrink-0 text-data font-bold text-accent font-mono">
            {e.abbrev}
          </div>
          <div className="flex-[2] min-w-0 text-data font-semibold text-white">
            {e.full}
          </div>
          <div className="flex-[3] min-w-0 text-data text-white/54 leading-[1.4]">
            {e.description}
          </div>
        </div>
      ))}
    </div>
  );
}
