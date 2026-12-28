export type PinRole =
  | 'power'
  | 'ground'
  | 'usb2'
  | 'superspeed'
  | 'config'
  | 'sideband'
  | 'proprietary';

export interface PinInfo {
  readonly signal: string;
  readonly role: PinRole;
}

export interface ConnectorPinout {
  /** Pin id (matching Contact.pin) → signal name and functional role. */
  readonly pins: Readonly<Record<string, PinInfo>>;
  /** Optional subtitle/caveat displayed inside the pinout SVG. */
  readonly note?: string;
}

const p = (signal: string, role: PinRole): PinInfo => ({ signal, role });

// ─── Reusable Standard USB Pinout Maps ────────────────────────────────────────

const USB2_4PIN: Record<string, PinInfo> = {
  '1': p('VBUS (+5V)', 'power'),
  '2': p('D− (Data−)', 'usb2'),
  '3': p('D+ (Data+)', 'usb2'),
  '4': p('GND', 'ground'),
};

const miniMicro5 = (idLabel: string): Record<string, PinInfo> => ({
  '1': p('VBUS (+5V)', 'power'),
  '2': p('D− (Data−)', 'usb2'),
  '3': p('D+ (Data+)', 'usb2'),
  '4': p(idLabel, 'config'),
  '5': p('GND', 'ground'),
});

const USB3_A: Record<string, PinInfo> = {
  ...USB2_4PIN,
  '5': p('StdA_SSRX−', 'superspeed'),
  '6': p('StdA_SSRX+', 'superspeed'),
  '7': p('GND_DRAIN', 'ground'),
  '8': p('StdA_SSTX−', 'superspeed'),
  '9': p('StdA_SSTX+', 'superspeed'),
};

const USB3_B: Record<string, PinInfo> = {
  ...USB2_4PIN,
  '5': p('StdB_SSTX−', 'superspeed'),
  '6': p('StdB_SSTX+', 'superspeed'),
  '7': p('GND_DRAIN', 'ground'),
  '8': p('StdB_SSRX−', 'superspeed'),
  '9': p('StdB_SSRX+', 'superspeed'),
};

const USB3_MICRO_B: Record<string, PinInfo> = {
  ...miniMicro5('ID (NC)'),
  '6': p('MicB_SSTX−', 'superspeed'),
  '7': p('MicB_SSTX+', 'superspeed'),
  '8': p('GND_DRAIN', 'ground'),
  '9': p('MicB_SSRX−', 'superspeed'),
  '10': p('MicB_SSRX+', 'superspeed'),
};

const USB3_MICRO_A: Record<string, PinInfo> = {
  ...miniMicro5('ID (GND)'),
  '6': p('MicA_SSRX−', 'superspeed'),
  '7': p('MicA_SSRX+', 'superspeed'),
  '8': p('GND_DRAIN', 'ground'),
  '9': p('MicA_SSTX−', 'superspeed'),
  '10': p('MicA_SSTX+', 'superspeed'),
};

const USB3_MICRO_AB: Record<string, PinInfo> = {
  ...miniMicro5('ID (OTG)'),
  '6': p('SSRX− / SSTX−', 'superspeed'),
  '7': p('SSRX+ / SSTX+', 'superspeed'),
  '8': p('GND_DRAIN', 'ground'),
  '9': p('SSTX− / SSRX−', 'superspeed'),
  '10': p('SSTX+ / SSRX+', 'superspeed'),
};

const TYPE_C_FULL: Record<string, PinInfo> = {
  A1: p('GND', 'ground'),
  A2: p('TX1+', 'superspeed'),
  A3: p('TX1−', 'superspeed'),
  A4: p('VBUS', 'power'),
  A5: p('CC1', 'config'),
  A6: p('D+', 'usb2'),
  A7: p('D−', 'usb2'),
  A8: p('SBU1', 'sideband'),
  A9: p('VBUS', 'power'),
  A10: p('RX2−', 'superspeed'),
  A11: p('RX2+', 'superspeed'),
  A12: p('GND', 'ground'),
  B1: p('GND', 'ground'),
  B2: p('TX2+', 'superspeed'),
  B3: p('TX2−', 'superspeed'),
  B4: p('VBUS', 'power'),
  B5: p('CC2', 'config'),
  B6: p('D+', 'usb2'),
  B7: p('D−', 'usb2'),
  B8: p('SBU2', 'sideband'),
  B9: p('VBUS', 'power'),
  B10: p('RX1−', 'superspeed'),
  B11: p('RX1+', 'superspeed'),
  B12: p('GND', 'ground'),
};

const TYPE_C_USB2: Record<string, PinInfo> = {
  A1: p('GND', 'ground'),
  A4: p('VBUS', 'power'),
  A5: p('CC1', 'config'),
  A6: p('D+', 'usb2'),
  A7: p('D−', 'usb2'),
  A8: p('SBU1', 'sideband'),
  A9: p('VBUS', 'power'),
  A12: p('GND', 'ground'),
  B1: p('GND', 'ground'),
  B4: p('VBUS', 'power'),
  B5: p('CC2', 'config'),
  B6: p('D+', 'usb2'),
  B7: p('D−', 'usb2'),
  B8: p('SBU2', 'sideband'),
  B9: p('VBUS', 'power'),
  B12: p('GND', 'ground'),
};

const TYPE_C_POWER: Record<string, PinInfo> = {
  A1: p('GND', 'ground'),
  A4: p('VBUS', 'power'),
  A5: p('CC1', 'config'),
  A6: p('D+ (shorted)', 'config'),
  A7: p('D− (shorted)', 'config'),
  A9: p('VBUS', 'power'),
  A12: p('GND', 'ground'),
  B1: p('GND', 'ground'),
  B4: p('VBUS', 'power'),
  B5: p('CC2', 'config'),
  B6: p('D+ (shorted)', 'config'),
  B7: p('D− (shorted)', 'config'),
  B9: p('VBUS', 'power'),
  B12: p('GND', 'ground'),
};

// ─── Helper for sequential C1..Cn estimated contact lists ─────────────────────

function cMap(entries: readonly [string, PinRole][]): Record<string, PinInfo> {
  const out: Record<string, PinInfo> = {};
  entries.forEach(([signal, role], i) => {
    out[`C${i + 1}`] = p(signal, role);
  });
  return out;
}

const MAGSAFE_PINS: Record<string, PinInfo> = {
  '1': p('GND', 'ground'),
  '2': p('DC+ (V+)', 'power'),
  '3': p('ID / Control', 'config'),
  '4': p('DC+ (V+)', 'power'),
  '5': p('GND', 'ground'),
};

const TTA_24_PINS = cMap([
  ['GND', 'ground'], ['GND', 'ground'], ['VBUS / Ext +5V', 'power'], ['UART TX', 'sideband'],
  ['UART RX', 'sideband'], ['UART RTS', 'sideband'], ['UART CTS', 'sideband'], ['UART DTR / ID', 'config'],
  ['USB D+', 'usb2'], ['USB D−', 'usb2'], ['USB VBUS', 'power'], ['Audio Mic+', 'sideband'],
  ['Audio Mic−', 'sideband'], ['Audio Ear L', 'sideband'], ['Audio Ear R', 'sideband'], ['Audio GND', 'ground'],
  ['Charge + (4.2V/5V)', 'power'], ['Charge + (4.2V/5V)', 'power'], ['Charge Sense', 'config'], ['Battery +', 'power'],
  ['Ext Power +', 'power'], ['Accessory Detect', 'config'], ['GND', 'ground'], ['GND', 'ground'],
]);

// ─── Full 60-Connector Pinout Registry ────────────────────────────────────────

export const connectorPinouts: Readonly<Record<string, ConnectorPinout>> = {
  // ── Standard USB (21) ───────────────────────────────────────────────────────
  'usb-type-a-1': { pins: USB2_4PIN },
  'usb-type-b-1': { pins: USB2_4PIN },
  'usb-type-a-2': { pins: USB2_4PIN },
  'usb-type-b-2': { pins: USB2_4PIN },
  'usb-mini-b-2': { pins: miniMicro5('ID (NC)') },
  'usb-mini-a-2': { pins: miniMicro5('ID (GND)') },
  'usb-mini-ab-2': { pins: miniMicro5('ID (OTG)') },
  'usb-micro-a-2': { pins: miniMicro5('ID (GND)') },
  'usb-micro-ab-2': { pins: miniMicro5('ID (OTG)') },
  'usb-micro-b-2': { pins: miniMicro5('ID (NC)') },
  'usb-type-a-3': { pins: USB3_A },
  'usb-type-b-3': { pins: USB3_B },
  'usb-micro-a-3': { pins: USB3_MICRO_A },
  'usb-micro-ab-3': { pins: USB3_MICRO_AB },
  'usb-micro-b-3': { pins: USB3_MICRO_B },
  'usb-type-c': {
    pins: TYPE_C_FULL,
    note: '24-pin reversible receptacle. Plug omits B6/B7 (D+/D− on one side only) and uses B5 as VCONN.',
  },
  'usb-type-c-usb2': {
    pins: TYPE_C_USB2,
    note: 'SuperSpeed TX/RX pins (A2–A3, A10–A11, B2–B3, B10–B11) are omitted.',
  },
  'usb-type-c-power-only': {
    pins: TYPE_C_POWER,
    note: '14-contact power-only receptacle: D+/D− shorted internally for charging detection; no USB data routed.',
  },
  'usb-pd-standard-a': {
    pins: USB3_A,
    note: 'Same 9 contacts as USB 3 Type-A, rated to 5A / 20V (100W) with USB PD 1.0 BFSK signaling on VBUS.',
  },
  'usb-pd-standard-b': {
    pins: USB3_B,
    note: 'Same 9 contacts as USB 3 Type-B, rated to 5A / 20V (100W) with USB PD 1.0 BFSK signaling on VBUS.',
  },
  'usb-pd-micro': {
    pins: miniMicro5('ID (PD)'),
    note: 'Mechanically identical to Micro-USB, rated to 3A / 20V (60W) with USB PD 1.0 BFSK signaling on VBUS.',
  },

  // ── DisplayPort / A/V / Motherboard / Industrial ────────────────────────────
  displayport: {
    pins: {
      '1': p('ML_Lane 0+', 'superspeed'), '2': p('GND', 'ground'), '3': p('ML_Lane 0−', 'superspeed'),
      '4': p('ML_Lane 1+', 'superspeed'), '5': p('GND', 'ground'), '6': p('ML_Lane 1−', 'superspeed'),
      '7': p('ML_Lane 2+', 'superspeed'), '8': p('GND', 'ground'), '9': p('ML_Lane 2−', 'superspeed'),
      '10': p('ML_Lane 3+', 'superspeed'), '11': p('GND', 'ground'), '12': p('ML_Lane 3−', 'superspeed'),
      '13': p('CONFIG1', 'config'), '14': p('CONFIG2', 'config'),
      '15': p('AUX CH+', 'sideband'), '16': p('GND', 'ground'), '17': p('AUX CH−', 'sideband'),
      '18': p('Hot Plug Detect', 'config'), '19': p('Return (GND)', 'ground'), '20': p('DP_PWR (+3.3V)', 'power'),
    },
  },
  'mini-displayport': {
    pins: {
      '1': p('GND', 'ground'), '2': p('Hot Plug Detect', 'config'), '3': p('ML_Lane 0+', 'superspeed'),
      '4': p('CONFIG1', 'config'), '5': p('ML_Lane 0−', 'superspeed'), '6': p('CONFIG2', 'config'),
      '7': p('GND', 'ground'), '8': p('GND', 'ground'), '9': p('ML_Lane 1+', 'superspeed'),
      '10': p('ML_Lane 3+', 'superspeed'), '11': p('ML_Lane 1−', 'superspeed'), '12': p('ML_Lane 3−', 'superspeed'),
      '13': p('GND', 'ground'), '14': p('GND', 'ground'), '15': p('ML_Lane 2+', 'superspeed'),
      '16': p('AUX CH+', 'sideband'), '17': p('ML_Lane 2−', 'superspeed'), '18': p('AUX CH−', 'sideband'),
      '19': p('GND', 'ground'), '20': p('DP_PWR (+3.3V)', 'power'),
    },
  },
  'powered-usb': {
    pins: {
      ...USB2_4PIN,
      '5': p('Aux Power (+5/12/24V)', 'power'),
      '6': p('Aux Power GND', 'ground'),
      '7': p('Aux Power GND', 'ground'),
      '8': p('Aux Power (+5/12/24V)', 'power'),
    },
  },
  'motherboard-usb-type-e-header': {
    pins: {
      '1': p('VBUS', 'power'), '2': p('TX1+', 'superspeed'), '3': p('TX1−', 'superspeed'), '4': p('GND', 'ground'),
      '5': p('RX1+', 'superspeed'), '6': p('RX1−', 'superspeed'), '7': p('VBUS', 'power'), '8': p('CC1', 'config'),
      '9': p('SBU1', 'sideband'), '10': p('SBU2', 'sideband'), '11': p('VBUS', 'power'), '12': p('D−', 'usb2'),
      '13': p('D+', 'usb2'), '14': p('GND', 'ground'), '15': p('RX2+', 'superspeed'), '16': p('RX2−', 'superspeed'),
      '17': p('GND', 'ground'), '18': p('TX2−', 'superspeed'), '19': p('TX2+', 'superspeed'), '20': p('CC2', 'config'),
    },
    note: 'USB-IF Front-Panel Type-E Key-A 20-pin header for one front-panel USB Type-C port.',
  },
  'motherboard-usb-type-e-key-b-header': {
    pins: {
      '1': p('VBUS (Port 1)', 'power'), '2': p('TX1+', 'superspeed'), '3': p('TX1−', 'superspeed'), '4': p('GND', 'ground'),
      '5': p('RX1+', 'superspeed'), '6': p('RX1−', 'superspeed'), '7': p('VBUS (Port 2)', 'power'), '8': p('D− (Port 2)', 'usb2'),
      '9': p('D+ (Port 2)', 'usb2'), '10': p('GND', 'ground'), '11': p('VBUS (Port 1)', 'power'), '12': p('D− (Port 1)', 'usb2'),
      '13': p('D+ (Port 1)', 'usb2'), '14': p('GND', 'ground'), '15': p('RX2+', 'superspeed'), '16': p('RX2−', 'superspeed'),
      '17': p('GND', 'ground'), '18': p('TX2−', 'superspeed'), '19': p('TX2+', 'superspeed'), '20': p('GND', 'ground'),
    },
    note: 'USB-IF Front-Panel Type-E Key-B 20-pin header for two Standard-A USB 3.1 ports.',
  },
  'motherboard-usb-2-header': {
    pins: {
      '1': p('VBUS (Port 1)', 'power'), '2': p('VBUS (Port 2)', 'power'),
      '3': p('D− (Port 1)', 'usb2'), '4': p('D− (Port 2)', 'usb2'),
      '5': p('D+ (Port 1)', 'usb2'), '6': p('D+ (Port 2)', 'usb2'),
      '7': p('GND (Port 1)', 'ground'), '8': p('GND (Port 2)', 'ground'),
      '10': p('NC / OC#', 'config'),
    },
    note: 'Intel 9-pin Front Panel USB 2.0 header (Pin 9 intentionally absent as mechanical key).',
  },
  'motherboard-usb-1-1-header': {
    pins: {
      '1': p('VBUS (Port 1)', 'power'), '2': p('VBUS (Port 2)', 'power'),
      '3': p('D− (Port 1)', 'usb2'), '4': p('D− (Port 2)', 'usb2'),
      '5': p('D+ (Port 1)', 'usb2'), '6': p('D+ (Port 2)', 'usb2'),
      '7': p('GND (Port 1)', 'ground'), '8': p('GND (Port 2)', 'ground'),
      '9': p('Shield / Key (varies)', 'proprietary'), '10': p('Shield / NC (varies)', 'proprietary'),
    },
    note: 'Pre-standard 2×5 motherboard header; exact pin order varied between board vendors.',
  },
  'motherboard-usb-3-header': {
    pins: {
      '1': p('VBUS (Port 1)', 'power'), '2': p('SSRX1−', 'superspeed'), '3': p('SSRX1+', 'superspeed'), '4': p('GND', 'ground'),
      '5': p('SSTX1−', 'superspeed'), '6': p('SSTX1+', 'superspeed'), '7': p('GND', 'ground'), '8': p('D1−', 'usb2'),
      '9': p('D1+', 'usb2'), '10': p('ID / NC', 'config'), '11': p('D2+', 'usb2'), '12': p('D2−', 'usb2'),
      '13': p('GND', 'ground'), '14': p('SSTX2+', 'superspeed'), '15': p('SSTX2−', 'superspeed'), '16': p('GND', 'ground'),
      '17': p('SSRX2+', 'superspeed'), '18': p('SSRX2−', 'superspeed'), '19': p('VBUS (Port 2)', 'power'),
    },
    note: 'Intel 19-pin internal USB 3.0 header (Pin 20 omitted as mechanical key).',
  },
  'usb-pogo-magnetic': {
    pins: USB2_4PIN,
    note: 'Not standardized; pin order shown is for Multicomp Pro MP009322 / MP009335.',
  },
  'm12-usb': {
    pins: USB2_4PIN,
    note: 'Representative 4-pin A-coded M12 USB 2.0 assignment; exact wiring varies by manufacturer.',
  },
  esatap: {
    pins: {
      S1: p('SATA GND', 'ground'), S2: p('SATA TX+', 'superspeed'), S3: p('SATA TX−', 'superspeed'),
      S4: p('SATA GND', 'ground'), S5: p('SATA RX−', 'superspeed'), S6: p('SATA RX+', 'superspeed'),
      S7: p('SATA GND', 'ground'),
      U1: p('USB VBUS (+5V)', 'power'), U2: p('USB D−', 'usb2'), U3: p('USB D+', 'usb2'), U4: p('USB GND', 'ground'),
      P1: p('+12V Power', 'power'), P2: p('+12V GND', 'ground'),
    },
    note: 'Combo eSATA + USB 2.0 receptacle with optional outer +12V power pads (eSATApd).',
  },
  'xbox-controller-port': {
    pins: cMap([
      ['VBUS (+5V)', 'power'], ['USB D−', 'usb2'], ['USB D+', 'usb2'],
      ['Video Sync (Yellow)', 'sideband'], ['GND', 'ground'],
    ]),
    note: 'Standard USB 1.1 signals plus an extra composite video-sync line for light guns.',
  },
  'xbox-360-breakaway': {
    pins: cMap([['VBUS (+5V)', 'power'], ['USB D−', 'usb2'], ['USB D+', 'usb2'], ['GND', 'ground']]),
    note: 'Inline 4-pin safety breakaway carrying standard USB 2.0 signals.',
  },

  // ── Apple / Microsoft / Magnetic ────────────────────────────────────────────
  'apple-lightning': {
    pins: cMap([
      ['GND', 'ground'], ['L0p (Lane 0+)', 'usb2'], ['L0n (Lane 0−)', 'usb2'], ['ID0 (Control)', 'config'],
      ['PWR (+5V / VBUS)', 'power'], ['L1n (Lane 1−)', 'usb2'], ['L1p (Lane 1+)', 'usb2'], ['ID1 (Control)', 'config'],
    ]),
    note: 'Standard 8-contact single-sided receptacle; reversibility comes from the plug’s double-sided 8+8-pad blade (2015–2017 iPad Pro used a 16-pin double-sided receptacle for USB 3.0).',
  },
  'apple-smart-connector': {
    pins: {
      '1': p('Power / Data', 'proprietary'),
      '2': p('GND / Return', 'ground'),
      '3': p('Power / Data', 'proprietary'),
    },
    note: '3-contact magnetic pad interface. Apple does not publish electrical pin assignments.',
  },
  'magsafe-1': { pins: MAGSAFE_PINS, note: 'Reversible 5-pin magnetic power connector; center pin carries 1-Wire adapter ID.' },
  'magsafe-2': { pins: MAGSAFE_PINS, note: 'Wider, thinner reversible 5-pin magnetic power connector; center pin carries 1-Wire adapter ID.' },
  'magsafe-3': { pins: MAGSAFE_PINS, note: 'Reversible 5-pin magnetic connector negotiating USB PD 3.1 (up to 28V / 140W) over the center control pin.' },
  'surface-connect': {
    pins: cMap([
      ['GND', 'ground'], ['GND', 'ground'], ['GND', 'ground'], ['+15V Power', 'power'], ['+15V Power', 'power'],
      ['+15V Power', 'power'], ['ID / Charge Sense', 'config'], ['USB 3 TX+', 'superspeed'], ['USB 3 TX−', 'superspeed'], ['GND', 'ground'],
      ['USB 3 RX+', 'superspeed'], ['USB 3 RX−', 'superspeed'], ['GND', 'ground'], ['USB 2 D+', 'usb2'], ['USB 2 D−', 'usb2'],
      ['Dock Detect / I2C', 'config'], ['DP AUX+', 'sideband'], ['DP AUX−', 'sideband'], ['DP HPD', 'config'], ['GND', 'ground'],
      ['GND', 'ground'], ['DP Lane 0+', 'superspeed'], ['DP Lane 0−', 'superspeed'], ['GND', 'ground'], ['DP Lane 1+', 'superspeed'],
      ['DP Lane 1−', 'superspeed'], ['GND', 'ground'], ['DP Lane 2+', 'superspeed'], ['DP Lane 2−', 'superspeed'], ['GND', 'ground'],
      ['DP Lane 3+', 'superspeed'], ['DP Lane 3−', 'superspeed'], ['GND', 'ground'], ['Control / Sideband', 'sideband'], ['+15V Power', 'power'],
      ['+15V Power', 'power'], ['+15V Power', 'power'], ['GND', 'ground'], ['GND', 'ground'], ['GND', 'ground'],
    ]),
    note: '40-position Surflink dock interface (functional grouping from teardowns; Microsoft does not publish the official pinout).',
  },

  // ── Legacy Mobile / PDA / Camera / Video Docks ──────────────────────────────
  'apple-dock-30-pin': {
    pins: cMap([
      ['GND', 'ground'], ['Audio/Video GND', 'ground'], ['Line Out R', 'sideband'], ['Line Out L', 'sideband'],
      ['Line In R', 'sideband'], ['Line In L', 'sideband'], ['S-Video Y', 'sideband'], ['Composite Video', 'sideband'],
      ['S-Video C', 'sideband'], ['Accessory Detect', 'config'], ['Serial GND', 'ground'], ['Serial TX', 'sideband'],
      ['Serial RX', 'sideband'], ['Reserved', 'proprietary'], ['GND', 'ground'], ['USB GND', 'ground'],
      ['Reserved', 'proprietary'], ['+3.3V Acc Power', 'power'], ['FireWire +12V', 'power'], ['FireWire +12V', 'power'],
      ['Accessory ID', 'config'], ['FireWire TPA−', 'superspeed'], ['USB Power (+5V)', 'power'], ['FireWire TPA+', 'superspeed'],
      ['USB D−', 'usb2'], ['FireWire TPB−', 'superspeed'], ['USB D+', 'usb2'], ['FireWire TPB+', 'superspeed'],
      ['FireWire GND', 'ground'], ['FireWire GND', 'ground'],
    ]),
    note: 'Secondary pinout reference; Apple never published the 30-pin Dock pinout.',
  },
  'motorola-emu': {
    pins: {
      '1': p('VBUS (+5V)', 'power'),
      '2': p('USB D− / Audio L', 'usb2'),
      '3': p('USB D+ / Audio R', 'usb2'),
      '4': p('EMU ID / Mic', 'config'),
      '5': p('GND', 'ground'),
    },
    note: 'Early 5-pin Mini-B shell multiplexing USB 2.0 and analog headset audio via Pin 4 resistor ID.',
  },
  'htc-extusb': {
    pins: cMap([
      ['VBUS (+5V)', 'power'], ['USB D−', 'usb2'], ['USB D+', 'usb2'], ['USB ID', 'config'], ['GND', 'ground'],
      ['Audio Out R', 'sideband'], ['Audio Out L', 'sideband'], ['Audio GND', 'ground'],
      ['Mic In', 'sideband'], ['Headset Switch', 'config'], ['Audio Detect', 'config'],
    ]),
    note: '11-pin asymmetric Mini-USB superset (C1–C5 match Mini-B; C6–C11 add stereo audio & mic).',
  },
  'nikon-uc-e6': {
    pins: cMap([
      ['VBUS (+5V)', 'power'], ['USB D−', 'usb2'], ['USB D+', 'usb2'], ['GND', 'ground'],
      ['Composite Video Out', 'sideband'], ['Audio Out', 'sideband'], ['A/V GND', 'ground'], ['NC / Shield', 'proprietary'],
    ]),
    note: '8-pin mini camera connector combining USB 2.0 with analog composite video/audio.',
  },
  'olympus-12-pin': {
    pins: cMap([
      ['GND', 'ground'], ['USB D−', 'usb2'], ['USB D+', 'usb2'], ['VBUS (+5V)', 'power'],
      ['Video Out', 'sideband'], ['A/V GND', 'ground'], ['Audio Out L', 'sideband'], ['Audio Out R', 'sideband'],
      ['Remote / Shutter', 'config'], ['DC Power In', 'power'], ['Reserved', 'proprietary'], ['Shield / GND', 'ground'],
    ]),
    note: 'Third-party CB-USB5/6 12-pin reference; Olympus does not publish an official pinout.',
  },
  'sony-multi-port': {
    pins: cMap([
      ['VBUS (+5V)', 'power'], ['USB D−', 'usb2'], ['USB D+', 'usb2'], ['USB ID', 'config'], ['GND', 'ground'],
      ['Multi +3.3V', 'power'], ['LANC / Control', 'sideband'], ['UART TX', 'sideband'], ['UART RX', 'sideband'], ['GND', 'ground'],
      ['Shutter Release', 'config'], ['Focus', 'config'], ['Audio / Video', 'sideband'], ['Power On/Off', 'config'], ['Accessory ID', 'config'],
    ]),
    note: '15-pin Micro-USB superset (C1–C5 standard Micro-B; C6–C15 Sony Multi camera control/AV).',
  },
  'samsung-11-pin-micro-usb': {
    pins: cMap([
      ['VBUS (+5V)', 'power'], ['USB D−', 'usb2'], ['USB D+', 'usb2'], ['USB ID', 'config'], ['GND', 'ground'],
      ['MHL_D+', 'superspeed'], ['MHL_D−', 'superspeed'], ['MHL_CBUS', 'config'],
      ['MHL_ID', 'config'], ['MHL GND', 'ground'], ['Accessory / NC', 'proprietary'],
    ]),
    note: '11-pin Micro-USB superset adding dedicated MHL video pins alongside standard USB 2.0.',
  },
  'palm-universal-connector': {
    pins: cMap([
      ['GND', 'ground'], ['USB D+', 'usb2'], ['USB D−', 'usb2'], ['USB VBUS (+5V)', 'power'],
      ['RS-232 TXD', 'sideband'], ['RS-232 RXD', 'sideband'], ['RS-232 RTS', 'sideband'], ['RS-232 CTS', 'sideband'],
      ['RS-232 DTR', 'sideband'], ['HotSync Interrupt', 'config'], ['Accessory ID', 'config'], ['+3.3V Out', 'power'],
      ['Charge +5V', 'power'], ['Charge +5V', 'power'], ['GND', 'ground'], ['GND', 'ground'],
    ]),
  },
  'palm-multi-connector': {
    pins: {
      '1': p('Charge +5V', 'power'), '2': p('Power Sense', 'config'), '3': p('Power GND', 'ground'),
      '4': p('Shield', 'ground'), '5': p('USB VBUS', 'power'), '6': p('USB D−', 'usb2'), '7': p('USB D+', 'usb2'),
      '8': p('GND', 'ground'), '9': p('UART TX', 'sideband'), '10': p('UART RX', 'sideband'),
      '11': p('HotSync', 'config'), '12': p('Accessory ID', 'config'), '13': p('Audio L', 'sideband'),
      '14': p('Audio R', 'sideband'), '15': p('Mic In', 'sideband'), '16': p('Audio GND', 'ground'),
      '17': p('+3.3V Out', 'power'), '18': p('Shield', 'ground'),
    },
    note: 'Palm Athena 18-pin connector with separate 3-pin charging group (1–3) and 15-pin data/shield block.',
  },
  'nokia-pop-port': {
    pins: cMap([
      ['VChar (+5V)', 'power'], ['Char GND', 'ground'], ['ACI (Control)', 'config'], ['VOut (+3.3V)', 'power'],
      ['USB VBUS', 'power'], ['USB D+ / FBus RX', 'usb2'], ['USB D− / FBus TX', 'usb2'], ['Data GND', 'ground'],
      ['XMic−', 'sideband'], ['XMic+', 'sideband'], ['HSEar L−', 'sideband'], ['HSEar L+', 'sideband'],
      ['HSEar R−', 'sideband'], ['HSEar R+', 'sideband'],
    ]),
  },
  'sony-ericsson-fast-port': {
    pins: cMap([
      ['Audio / Video', 'sideband'], ['Mic+', 'sideband'], ['Mic− / GND', 'ground'], ['Ear L', 'sideband'],
      ['Ear R', 'sideband'], ['Service / DFMS', 'config'], ['Service / DTMS', 'config'], ['Data GND', 'ground'],
      ['GND', 'ground'], ['USB D+', 'usb2'], ['USB D−', 'usb2'], ['VBUS / Charge (+5V)', 'power'],
    ]),
  },
  'tta-24-pin': {
    pins: TTA_24_PINS,
    note: 'Korean TTA standard TTAS.KO-06.0028 24-pin mobile connector.',
  },
  'samsung-24-pin': {
    pins: TTA_24_PINS,
    note: 'Shares the Korean TTA 24-pin layout; some Samsung models assign vendor-specific accessory pins.',
  },
  'samsung-20-pin': {
    pins: cMap([
      ['GND', 'ground'], ['GND', 'ground'], ['USB D+', 'usb2'], ['USB D−', 'usb2'], ['UART TX', 'sideband'],
      ['UART RX', 'sideband'], ['Audio L', 'sideband'], ['Audio R', 'sideband'], ['Mic In', 'sideband'], ['Audio GND', 'ground'],
      ['Video Out', 'sideband'], ['Accessory ID', 'config'], ['Headset Key', 'config'], ['Reserved', 'proprietary'], ['Reserved', 'proprietary'],
      ['VBUS (+5V)', 'power'], ['Charge +5V', 'power'], ['Charge +5V', 'power'], ['GND', 'ground'], ['GND', 'ground'],
    ]),
    note: 'Representative Samsung 20-pin (D800/B2100) pinout from service manuals and secondary references.',
  },
  'samsung-18-pin': {
    pins: cMap([
      ['Charge +5V', 'power'], ['Charge +5V', 'power'], ['UART / USB TX', 'sideband'], ['UART / USB RX', 'sideband'],
      ['USB D+', 'usb2'], ['USB D−', 'usb2'], ['GND', 'ground'], ['GND', 'ground'], ['Accessory ID', 'config'],
      ['Audio L', 'sideband'], ['Audio R', 'sideband'], ['Mic In', 'sideband'], ['Audio GND', 'ground'],
      ['Power On', 'config'], ['JIG / Test', 'proprietary'], ['Reserved', 'proprietary'], ['GND', 'ground'], ['GND', 'ground'],
    ]),
    note: 'Representative Samsung 18-pin layout (D500-era); exact assignments differed between phone models.',
  },
  'lg-18-pin': {
    pins: cMap([
      ['GND', 'ground'], ['VBUS (+5V)', 'power'], ['Charge +5V', 'power'], ['USB D−', 'usb2'], ['USB D+', 'usb2'],
      ['UART TX', 'sideband'], ['UART RX', 'sideband'], ['Accessory ID', 'config'], ['GND', 'ground'],
      ['Audio L', 'sideband'], ['Audio R', 'sideband'], ['Mic+', 'sideband'], ['Mic−', 'sideband'],
      ['Audio GND', 'ground'], ['Headset Switch', 'config'], ['Video Out', 'sideband'], ['Reserved', 'proprietary'], ['GND', 'ground'],
    ]),
    note: 'LG 18-pin MMI connector reference (KP502/KP550-era).',
  },
  'samsung-galaxy-tab-30-pin': {
    pins: cMap([
      ['GND', 'ground'], ['GND', 'ground'], ['USB D+', 'usb2'], ['USB D−', 'usb2'], ['IF_CON_SENSE', 'config'],
      ['Accessory ID', 'config'], ['VBUS (+5V)', 'power'], ['VBUS (+5V)', 'power'], ['VBUS (+5V)', 'power'], ['VBUS (+5V)', 'power'],
      ['Accessory Power', 'power'], ['Audio L', 'sideband'], ['Audio R', 'sideband'], ['Audio GND', 'ground'], ['GND', 'ground'],
      ['HDMI / MHL D2+', 'superspeed'], ['HDMI / MHL D2−', 'superspeed'], ['GND', 'ground'], ['HDMI / MHL D1+', 'superspeed'], ['HDMI / MHL D1−', 'superspeed'],
      ['GND', 'ground'], ['HDMI / MHL D0+', 'superspeed'], ['HDMI / MHL D0−', 'superspeed'], ['GND', 'ground'], ['HDMI CLK+', 'superspeed'],
      ['HDMI CLK−', 'superspeed'], ['HDMI CEC', 'config'], ['HDMI HPD', 'config'], ['GND', 'ground'], ['GND', 'ground'],
    ]),
    note: 'Samsung Galaxy Tab 30-pin reference (not interchangeable with Apple 30-pin).',
  },
  pdmi: {
    pins: cMap([
      ['DP Lane 0+', 'superspeed'], ['DP Lane 0−', 'superspeed'], ['GND', 'ground'], ['DP Lane 1+', 'superspeed'], ['DP Lane 1−', 'superspeed'],
      ['GND', 'ground'], ['DP AUX+', 'sideband'], ['DP AUX−', 'sideband'], ['DP HPD', 'config'], ['HDMI CEC', 'config'],
      ['USB 3 SSRX+', 'superspeed'], ['USB 3 SSRX−', 'superspeed'], ['GND', 'ground'], ['USB 3 SSTX+', 'superspeed'], ['USB 3 SSTX−', 'superspeed'],
      ['GND', 'ground'], ['USB 2 D+', 'usb2'], ['USB 2 D−', 'usb2'], ['USB OTG ID', 'config'], ['GND', 'ground'],
      ['Audio L Out', 'sideband'], ['Audio R Out', 'sideband'], ['Audio GND', 'ground'], ['Host Power +5V', 'power'], ['Host Power +5V', 'power'],
      ['High-Current +5V', 'power'], ['High-Current +5V', 'power'], ['Dock Sense', 'config'], ['GND', 'ground'], ['GND', 'ground'],
    ]),
    note: 'ANSI/CEA-2017-A 30-pin portable media interface combining 2-lane DisplayPort, USB 3.0, and power.',
  },
  supermhl: {
    pins: cMap([
      ['GND', 'ground'], ['A/V Lane 0+', 'superspeed'], ['A/V Lane 0−', 'superspeed'], ['GND', 'ground'],
      ['A/V Lane 1+', 'superspeed'], ['A/V Lane 1−', 'superspeed'], ['GND', 'ground'], ['A/V Lane 2+', 'superspeed'],
      ['A/V Lane 2−', 'superspeed'], ['VBUS (up to 40W)', 'power'], ['VBUS (up to 40W)', 'power'], ['eCBUS+', 'config'],
      ['eCBUS−', 'config'], ['Control / ID', 'config'], ['VBUS (up to 40W)', 'power'], ['GND', 'ground'],
      ['GND', 'ground'], ['VBUS (up to 40W)', 'power'], ['Control / ID', 'config'], ['eCBUS−', 'config'],
      ['eCBUS+', 'config'], ['VBUS (up to 40W)', 'power'], ['VBUS (up to 40W)', 'power'], ['A/V Lane 3−', 'superspeed'],
      ['A/V Lane 3+', 'superspeed'], ['GND', 'ground'], ['A/V Lane 4−', 'superspeed'], ['A/V Lane 4+', 'superspeed'],
      ['GND', 'ground'], ['A/V Lane 5−', 'superspeed'], ['A/V Lane 5+', 'superspeed'], ['GND', 'ground'],
    ]),
    note: 'Reversible 32-pin schematic (6 A/V lanes, eCBUS, and up to 40W VBUS; exact physical pin map requires MHL spec).',
  },
  'gpmi-type-b': {
    pins: {},
    note: 'Pin count and physical pinout are unpublished by SUCA/HiSilicon (carries up to 192 Gbps A/V+data and 480W power).',
  },
};
