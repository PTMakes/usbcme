import { cite, dpSpeed, gpmi, thunderbolt, typeCAccessory } from './specCitations';
import type { AlternativeMode } from './types';

export const dpAltMode1_2 = {
  citation: dpSpeed,
  name: 'DisplayPort 1.2 Alt Mode',
  organization: 'VESA',
  year: '2014',
  maxSpeed: '17.28 Gbps (HBR2 × 4 lanes)',
  differencesFromStandard:
    'Uses USB-C SuperSpeed pins. Supports 2-lane mode for simultaneous USB 3.x data, or 4-lane mode for full bandwidth. First DP Alt Mode standard with MST daisy-chaining support.',
} as const satisfies AlternativeMode;

export const debugAccessoryAltMode = {
  citation: typeCAccessory,
  name: 'Debug Accessory Mode',
  organization: 'USB-IF',
  year: '2014',
  maxSpeed: 'N/A (debug signals)',
  differencesFromStandard:
    'Repurposes USB-C SBU and SuperSpeed pins for SWD/JTAG debug, UART console, or trace signals. Used by hardware developers for board firmware install/debugging. Detected when both CC pins see the same termination: Rd/Rd or Rp/Rp.',
} as const satisfies AlternativeMode;

export const thunderbolt3AltMode = {
  citation: thunderbolt,
  name: 'Thunderbolt 3',
  organization: 'Intel',
  year: '2015',
  maxSpeed: '40 Gbps',
  differencesFromStandard:
    'Tunnels PCIe 3.0 ×4 and DisplayPort 1.2 over USB-C. Supports eGPUs, external NVMe, and 10GbE networking. Requires active cables for 40 Gbps over 2 m. Uses all four USB-C SuperSpeed lanes.',
} as const satisfies AlternativeMode;

export const audioAdapterAltMode = {
  citation: typeCAccessory,
  name: 'Audio Adapter Accessory',
  organization: 'USB-IF',
  year: '2014',
  maxSpeed: 'N/A (analog audio)',
  differencesFromStandard:
    'Maps analog audio signals (L/R audio, mic, ground) to USB-C SBU and D± pins, enabling passive USB-C to 3.5 mm adapters. Requires device support — many phones use digital USB Audio Class instead. Detected by Ra on both CC pins. Deprecated in USB Type-C Release 2.3 (October 2023).',
} as const satisfies AlternativeMode;

export const hdmiAltMode = {
  citation: cite('HDMI 1.4b specification', 'https://www.hdmi.org/spec/hdmi1_4b'),
  name: 'HDMI Alt Mode',
  organization: 'HDMI Licensing',
  year: '2016',
  maxSpeed: '10.2 Gbps',
  differencesFromStandard:
    'Carries native HDMI signaling over USB-C without protocol conversion. Limited to HDMI 1.4b — does not support HDMI 2.0/2.1 features. Rarely adopted; most USB-C to HDMI adapters use DP Alt Mode with a protocol converter instead.',
} as const satisfies AlternativeMode;

export const mhlAltMode = {
  citation: cite('MHL — superMHL white paper', 'https://www.mhltech.org/docs/superMHL_WhitePaper.pdf#page=4'),
  name: 'MHL Alt Mode',
  organization: 'MHL Consortium',
  year: '2014',
  maxSpeed: '24 Gbps',
  differencesFromStandard:
    'Mobile High-Definition Link for connecting phones/tablets to displays over USB-C. Supports simultaneous device charging over the same cable. Limited adoption on USB-C — largely superseded by DP Alt Mode.',
} as const satisfies AlternativeMode;

export const dpAltMode1_4 = {
  citation: dpSpeed,
  name: 'DisplayPort 1.4 Alt Mode',
  organization: 'VESA',
  year: '2018',
  maxSpeed: '25.92 Gbps (HBR3 × 4 lanes)',
  differencesFromStandard:
    'Adds DSC (Display Stream Compression) for higher resolutions, HDR10 metadata transport, and Forward Error Correction over USB-C. Same 2-lane/4-lane configurations as DP 1.2 Alt Mode.',
} as const satisfies AlternativeMode;

export const virtualLinkAltMode = {
  citation: dpSpeed,
  name: 'VirtualLink',
  organization: 'NVIDIA / Valve / Oculus / AMD / Microsoft',
  year: '2018',
  maxSpeed: '25.92 Gbps (HBR3 × 4 lanes)',
  differencesFromStandard:
    'Combined four HBR3 DisplayPort lanes, USB 3.2 data, and 27 W power into a single USB-C cable for VR headsets. Abandoned in 2020 — never widely adopted. Only appeared on NVIDIA RTX 2000 series GPUs.',
} as const satisfies AlternativeMode;

export const dpAltMode2_0 = {
  citation: dpSpeed,
  name: 'DisplayPort 2.0 Alt Mode',
  organization: 'VESA',
  year: '2020',
  maxSpeed: '77.37 Gbps (UHBR 20 × 4 lanes)',
  differencesFromStandard:
    'Uses USB4/Thunderbolt 3 PHY layer with 128b/132b encoding. Three UHBR link rates: UHBR 10 (40 Gbps), UHBR 13.5 (54 Gbps), UHBR 20 (77.37 Gbps). Supports up to three 4K@144Hz uncompressed.',
} as const satisfies AlternativeMode;

export const thunderbolt4AltMode = {
  citation: thunderbolt,
  name: 'Thunderbolt 4',
  organization: 'Intel',
  year: '2020',
  maxSpeed: '40 Gbps',
  differencesFromStandard:
    'Mandates full 40 Gbps on all receptacles, PCIe tunneling at 32 Gbps, dual 4K display support, hub support, wake-from-sleep, and Intel VT-d DMA protection. Fully USB4 compliant — all TB4 receptacles are USB4 receptacles.',
} as const satisfies AlternativeMode;

export const dpAltMode2_1 = {
  citation: dpSpeed,
  name: 'DisplayPort 2.1 Alt Mode',
  organization: 'VESA',
  year: '2022',
  maxSpeed: '77.37 Gbps (UHBR 20 × 4 lanes)',
  differencesFromStandard:
    'Aligns DP tunneling with USB4 v2. Adds Panel Replay for power savings, improved Adaptive-Sync, and updated cable requirements for longer passive cable support at UHBR rates.',
} as const satisfies AlternativeMode;

export const thunderbolt5AltMode = {
  citation: thunderbolt,
  name: 'Thunderbolt 5',
  organization: 'Intel',
  year: '2023',
  maxSpeed: '80 Gbps (120 Gbps bandwidth boost)',
  differencesFromStandard:
    'Uses PAM-3 signaling instead of NRZ. Bandwidth Boost provides 120 Gbps unidirectional for display-heavy workloads. PCIe 4.0 tunneling at 64 Gbps. DisplayPort 2.1 tunneling built-in. Announced September 2023; first products shipped in 2024.',
} as const satisfies AlternativeMode;

export const gpmiAltMode = {
  citation: gpmi,
  name: 'GPMI Type-C',
  organization: 'Shenzhen 8K UHD Video Industry Cooperation Alliance (SUCA)',
  year: '2025',
  maxSpeed: '96 Gbps',
  differencesFromStandard:
    'Chinese all-in-one AV interface carrying video, audio, data, control, and up to 240 W power (EPR-level) over USB-C. Approved by USB-IF for USB-C in late 2024; spec published February 2025. Includes an HDMI CEC-like control protocol. The proprietary GPMI Type-B connector doubles this to 192 Gbps and 480 W.',
} as const satisfies AlternativeMode;

// ─── Ordered List ─────────────────────────────────────────────────────────────

export const alternativeModes: AlternativeMode[] = [
  dpAltMode1_2,
  debugAccessoryAltMode,
  thunderbolt3AltMode,
  audioAdapterAltMode,
  hdmiAltMode,
  mhlAltMode,
  dpAltMode1_4,
  virtualLinkAltMode,
  dpAltMode2_0,
  thunderbolt4AltMode,
  dpAltMode2_1,
  thunderbolt5AltMode,
  gpmiAltMode,
];
