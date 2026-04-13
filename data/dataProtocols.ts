import type { DataProtocol } from './types';
import {
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC, miniDisplayPort,
} from './connectors';

// Shorthand for connectors compatible with all USB versions
const allConnectors = [
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
];

const usb3Connectors = [
  usbTypeA3, usbTypeB3, usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
];

// ─── Standard Data Protocols ──────────────────────────────────────────────────

export const usb1_0_LowSpeed = {
  year: '1996',
  marketingIcon: '/images/data-protocols/Basic-Speed.svg',
  marketingIconAuthor: 'USB Implementers Forum',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Certified_USB.svg',
  marketingName: 'Basic-Speed',
  protocol: 'USB 1.0 Low-Speed',
  organization: 'USB-IF',
  compatibleConnectors: allConnectors,
  maxDataSpeed: '1.5 Mbps (Low-Speed)',
} as const satisfies DataProtocol;

export const usb1_0_FullSpeed = {
  year: '1996',
  marketingIcon: '/images/data-protocols/Basic-Speed.svg',
  marketingIconAuthor: 'USB Implementers Forum',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Certified_USB.svg',
  marketingName: 'Basic-Speed',
  protocol: 'USB 1.0 Full-Speed',
  organization: 'USB-IF',
  compatibleConnectors: allConnectors,
  maxDataSpeed: '12 Mbps (Full-Speed)',
} as const satisfies DataProtocol;

export const usb1_1_LowSpeed = {
  year: '1998',
  marketingIcon: '/images/data-protocols/Basic-Speed.svg',
  marketingIconAuthor: 'USB Implementers Forum',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Certified_USB.svg',
  marketingName: 'Basic-Speed',
  protocol: 'USB 1.1 Low-Speed',
  organization: 'USB-IF',
  compatibleConnectors: allConnectors,
  maxDataSpeed: '1.5 Mbps (Low-Speed)',
} as const satisfies DataProtocol;

export const usb1_1_FullSpeed = {
  year: '1998',
  marketingIcon: '/images/data-protocols/Basic-Speed.svg',
  marketingIconAuthor: 'USB Implementers Forum',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Certified_USB.svg',
  marketingName: 'Basic-Speed',
  protocol: 'USB 1.1 Full-Speed',
  organization: 'USB-IF',
  compatibleConnectors: allConnectors,
  maxDataSpeed: '12 Mbps (Full-Speed)',
} as const satisfies DataProtocol;

export const usb2_0 = {
  year: '2000',
  marketingIcon: '/images/data-protocols/High-Speed.svg',
  marketingIconAuthor: 'USB Implementers Forum',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Certified_Hi-Speed_USB.svg',
  marketingName: 'High-Speed',
  protocol: 'USB 2.0',
  organization: 'USB-IF',
  compatibleConnectors: [
    usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2, usbMiniAB2,
    usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
    usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
  ],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const usb3_2_Gen1x1 = {
  year: '2008',
  marketingIcon: '/images/data-protocols/USB_5Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_5Gbps_logo.svg',
  marketingName: 'USB 5Gbps',
  protocol: 'USB 3.2 Gen 1x1\n(Re-Named from USB 3.0)',
  organization: 'USB-IF',
  compatibleConnectors: usb3Connectors,
  maxDataSpeed: '5 Gbps (SuperSpeed)',
} as const satisfies DataProtocol;

export const usb3_2_Gen2x1 = {
  year: '2017',
  marketingIcon: '/images/data-protocols/USB_10Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_10Gbps_logo.svg',
  marketingName: 'USB 10Gbps',
  protocol: 'USB 3.2 Gen 2x1\n(Re-Named from USB 3.1)',
  organization: 'USB-IF',
  compatibleConnectors: usb3Connectors,
  maxDataSpeed: '10 Gbps (SuperSpeed+)',
} as const satisfies DataProtocol;

export const usb3_2_Gen2x2 = {
  year: '2017',
  marketingIcon: '/images/data-protocols/USB_20Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_20Gbps_logo.svg',
  marketingName: 'USB 20Gbps',
  protocol: 'USB 3.2 Gen 2x2',
  organization: 'USB-IF',
  compatibleConnectors: usb3Connectors,
  maxDataSpeed: '20 Gbps (SuperSpeed USB 20Gbps)',
} as const satisfies DataProtocol;

export const usb4_Gen3x1 = {
  year: '2019',
  marketingIcon: '/images/data-protocols/USB_20Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_20Gbps_logo.svg',
  marketingName: 'USB 20Gbps',
  protocol: 'USB4 Gen 3x1\n(Based on Thunderbolt 3)',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '20 Gbps',
} as const satisfies DataProtocol;

export const usb4_Gen3x2 = {
  year: '2019',
  marketingIcon: '/images/data-protocols/USB_40Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_40Gbps_logo_01.svg',
  marketingName: 'USB 40Gbps',
  protocol: 'USB4 Gen 3x2',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '40 Gbps',
} as const satisfies DataProtocol;

export const usb4_Gen4x2 = {
  year: '2022',
  marketingIcon: '/images/data-protocols/USB_80Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_80Gbps_logo.svg',
  marketingName: 'USB 80Gbps',
  protocol: 'USB4 Gen 4x2',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '80Gbps or 120Gbps⇄40Gbps',
} as const satisfies DataProtocol;

// ─── Proprietary Data Protocols ───────────────────────────────────────────────

export const thunderbolt_1 = {
  year: '2011',
  marketingIcon: '/images/data-protocols/Thunderbolt_Symbol.svg',
  marketingIconAuthor: 'Apple, Inc.',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Thunderbolt_Symbol.svg',
  marketingName: 'Thunderbolt 1',
  protocol: 'Thunderbolt 1',
  organization: 'Intel',
  compatibleConnectors: [miniDisplayPort],
  maxDataSpeed: '10 Gbps',
} as const satisfies DataProtocol;

export const thunderbolt_2 = {
  year: '2013',
  marketingIcon: '/images/data-protocols/Thunderbolt_Symbol.svg',
  marketingIconAuthor: 'Apple, Inc.',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Thunderbolt_Symbol.svg',
  marketingName: 'Thunderbolt 2',
  protocol: 'Thunderbolt 2',
  organization: 'Intel',
  compatibleConnectors: [miniDisplayPort],
  maxDataSpeed: '20 Gbps',
} as const satisfies DataProtocol;

export const thunderbolt_3 = {
  year: '2015',
  marketingIcon: '/images/data-protocols/Thunderbolt_Symbol.svg',
  marketingIconAuthor: 'Apple, Inc.',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Thunderbolt_Symbol.svg',
  marketingName: 'Thunderbolt 3',
  protocol: 'Thunderbolt 3',
  organization: 'Intel',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '40 Gbps',
} as const satisfies DataProtocol;

export const thunderbolt_4 = {
  year: '2020',
  marketingIcon: '/images/data-protocols/Thunderbolt_Symbol.svg',
  marketingIconAuthor: 'Apple, Inc.',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Thunderbolt_Symbol.svg',
  marketingName: 'Thunderbolt 4',
  protocol: 'Thunderbolt 4',
  organization: 'Intel',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '40 Gbps',
} as const satisfies DataProtocol;

export const thunderbolt_5 = {
  year: '2023',
  marketingIcon: '/images/data-protocols/Thunderbolt_Symbol.svg',
  marketingIconAuthor: 'Apple, Inc.',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Thunderbolt_Symbol.svg',
  marketingName: 'Thunderbolt 5',
  protocol: 'Thunderbolt 5',
  organization: 'Intel',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '80 Gbps or 120Gbps⇄40Gbps',
} as const satisfies DataProtocol;

// ─── Ordered Lists ────────────────────────────────────────────────────────────

export const dataProtocols: DataProtocol[] = [
  usb1_0_LowSpeed,
  usb1_0_FullSpeed,
  usb1_1_LowSpeed,
  usb1_1_FullSpeed,
  usb2_0,
  usb3_2_Gen1x1,
  usb3_2_Gen2x1,
  usb3_2_Gen2x2,
  usb4_Gen3x1,
  usb4_Gen3x2,
  usb4_Gen4x2,
];

export const proprietaryDataProtocols: DataProtocol[] = [
  thunderbolt_1,
  thunderbolt_2,
  thunderbolt_3,
  thunderbolt_4,
  thunderbolt_5,
];
