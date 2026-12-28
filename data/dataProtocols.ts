import { cite, connectorCitation, dpSpeed, gpmi, thunderbolt, usb2Speed, usb3Speed, usb4Speed } from './specCitations';
import type { DataProtocol } from './types';
import {
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC, miniDisplayPort,
  usbPdStandardA, usbPdStandardB, usbPdMicro, usbTypeCUsb2, displayPort, samsung18Pin, samsung24Pin, pdmi, superMhl,
  motherboardUsbTypeEKeyBHeader, m12Usb, usbPogoMagnetic,
  appleDock30Pin, appleLightning, appleSmartConnector, eSataP, gpmiTypeB, htcExtUsb, lg18Pin, motherboardUsb11Header, motherboardUsb2Header, motherboardUsb3Header, motherboardUsbTypeEHeader, motorolaEmu, nikonUcE6, nokiaPopPort, olympus12Pin, palmMultiConnector, palmUniversalConnector, poweredUsb, samsung11PinMicroUsb, samsung20Pin, samsungGalaxyTab30Pin, sonyEricssonFastPort, sonyMultiPort, surfaceConnect, tta24Pin, xbox360Breakaway, xboxControllerPort,
} from './connectors';

// Shorthand for connectors compatible with all USB versions
const allConnectors = [
  usbTypeA1, usbTypeB1, usbTypeA2, usbTypeB2, usbMiniA2, usbMiniB2,
  usbMiniAB2, usbMicroA2, usbMicroB2, usbMicroAB2, usbTypeA3, usbTypeB3,
  usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
  usbPdStandardA, usbPdStandardB, usbPdMicro, usbTypeCUsb2,
];

const usb3Connectors = [
  usbTypeA3, usbTypeB3, usbMicroA3, usbMicroB3, usbMicroAB3, usbTypeC,
  usbPdStandardA, usbPdStandardB, usbPdMicro,
];

// ─── Standard Data Protocols ──────────────────────────────────────────────────

export const usb1_0_LowSpeed = {
  citation: usb2Speed,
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
  citation: usb2Speed,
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
  citation: usb2Speed,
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
  citation: usb2Speed,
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
  citation: usb2Speed,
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
    usbPdStandardA, usbPdStandardB, usbPdMicro, usbTypeCUsb2,
  ],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const usb3_2_Gen1x1 = {
  citation: usb3Speed,
  year: '2008',
  marketingIcon: '/images/data-protocols/USB_5Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_5Gbps_logo.svg',
  marketingName: 'USB 5Gbps',
  protocol: 'USB 3.2 Gen 1x1\n(Renamed from USB 3.0)',
  organization: 'USB-IF',
  compatibleConnectors: usb3Connectors,
  maxDataSpeed: '5 Gbps (SuperSpeed)',
} as const satisfies DataProtocol;

export const usb3_2_Gen2x1 = {
  citation: usb3Speed,
  year: '2013',
  marketingIcon: '/images/data-protocols/USB_10Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_10Gbps_logo.svg',
  marketingName: 'USB 10Gbps',
  protocol: 'USB 3.2 Gen 2x1\n(Renamed from USB 3.1 Gen 2)',
  organization: 'USB-IF',
  compatibleConnectors: usb3Connectors,
  maxDataSpeed: '10 Gbps (SuperSpeed+)',
} as const satisfies DataProtocol;

export const usb3_2_Gen1x2 = {
  citation: usb3Speed,
  year: '2017',
  marketingIcon: '/images/data-protocols/USB_10Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_10Gbps_logo.svg',
  marketingName: 'USB 10Gbps',
  protocol: 'USB 3.2 Gen 1x2',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '10 Gbps (2 × 5 Gbps lanes)',
} as const satisfies DataProtocol;

export const usb3_2_Gen2x2 = {
  citation: usb3Speed,
  year: '2017',
  marketingIcon: '/images/data-protocols/USB_20Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_20Gbps_logo.svg',
  marketingName: 'USB 20Gbps',
  protocol: 'USB 3.2 Gen 2x2',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '20 Gbps (SuperSpeed USB 20Gbps)',
} as const satisfies DataProtocol;

export const usb4_Gen2x1 = {
  citation: usb4Speed,
  year: '2019',
  marketingIcon: '/images/data-protocols/USB_10Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_10Gbps_logo.svg',
  marketingName: 'USB 10Gbps',
  protocol: 'USB4 Gen 2x1',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '10 Gbps',
} as const satisfies DataProtocol;

export const usb4_Gen2x2 = {
  citation: usb4Speed,
  year: '2019',
  marketingIcon: '/images/data-protocols/USB_20Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_20Gbps_logo.svg',
  marketingName: 'USB 20Gbps',
  protocol: 'USB4 Gen 2x2',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '20 Gbps',
} as const satisfies DataProtocol;

export const usb4_Gen3x1 = {
  citation: usb4Speed,
  year: '2019',
  marketingIcon: '/images/data-protocols/USB_20Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_20Gbps_logo.svg',
  marketingName: 'USB 20Gbps',
  protocol: 'USB4 Gen 3x1\n(USB4 v1.0, based on Thunderbolt 3)',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '20 Gbps',
} as const satisfies DataProtocol;

export const usb4_Gen3x2 = {
  citation: usb4Speed,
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
  citation: usb4Speed,
  year: '2022',
  marketingIcon: '/images/data-protocols/USB_80Gbps.svg',
  marketingIconAuthor: 'Megamasterbloc',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:USB_80Gbps_logo.svg',
  marketingName: 'USB 80Gbps',
  protocol: 'USB4 Gen 4x2\n(USB4 Version 2.0)',
  organization: 'USB-IF',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '80 Gbps or 120 Gbps ⇄ 40 Gbps',
} as const satisfies DataProtocol;

// ─── Proprietary Data Protocols ───────────────────────────────────────────────

export const thunderbolt_1 = {
  citation: thunderbolt,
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
  citation: thunderbolt,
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
  citation: thunderbolt,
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
  citation: thunderbolt,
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
  citation: thunderbolt,
  year: '2023',
  marketingIcon: '/images/data-protocols/Thunderbolt_Symbol.svg',
  marketingIconAuthor: 'Apple, Inc.',
  marketingIconLicense: 'Public Domain',
  marketingIconSource: 'https://commons.wikimedia.org/wiki/File:Thunderbolt_Symbol.svg',
  marketingName: 'Thunderbolt 5',
  protocol: 'Thunderbolt 5',
  organization: 'Intel',
  compatibleConnectors: [usbTypeC],
  maxDataSpeed: '80 Gbps or 120 Gbps ⇄ 40 Gbps',
} as const satisfies DataProtocol;

// ─── Proprietary Connector Data Protocols ─────────────────────────────────────

export const prop_mbUsb11Header = {
  citation: connectorCitation(motherboardUsb11Header),
  year: 'c. 1997',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'USB 1.1 Header',
  protocol: 'USB 1.1 Full-Speed',
  organization: 'Motherboard vendors',
  compatibleConnectors: [motherboardUsb11Header],
  maxDataSpeed: '12 Mbps (Full-Speed)',
} as const satisfies DataProtocol;

export const prop_poweredUsb = {
  citation: connectorCitation(poweredUsb),
  year: '1998',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'PoweredUSB',
  protocol: 'USB 2.0 High-Speed',
  organization: 'IBM / NCR / Microsoft / Berg',
  compatibleConnectors: [poweredUsb],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const prop_mbUsb2Header = {
  citation: connectorCitation(motherboardUsb2Header),
  year: '2000',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'USB 2.0 Header',
  protocol: 'USB 2.0 High-Speed',
  organization: 'Intel',
  compatibleConnectors: [motherboardUsb2Header],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const prop_tta24Pin = {
  citation: connectorCitation(tta24Pin),
  year: '2001',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'TTA 24-Pin',
  protocol: 'USB 1.1 Full-Speed',
  organization: 'TTA',
  compatibleConnectors: [tta24Pin],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_palmUniversal = {
  citation: connectorCitation(palmUniversalConnector),
  year: '2001',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Palm Universal Connector',
  protocol: 'USB 1.1 Full-Speed + RS-232 Serial',
  organization: 'Palm',
  compatibleConnectors: [palmUniversalConnector],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_xboxController = {
  citation: connectorCitation(xboxControllerPort),
  year: '2001',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Xbox Controller Receptacle',
  protocol: 'USB 1.1 Full-Speed',
  organization: 'Microsoft',
  compatibleConnectors: [xboxControllerPort],
  maxDataSpeed: '12 Mbps (Full-Speed)',
} as const satisfies DataProtocol;

export const prop_nokiaPopPort = {
  citation: cite('Nokia 9300 service manual — USB interface', 'https://www.edn.com/wp-content/uploads/2008/09/nokia-9300-bb.pdf#page=24'),
  year: '2002',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Nokia Pop-Port',
  protocol: 'USB 2.0 Full-Speed / FBus Serial (model-dependent)',
  organization: 'Nokia',
  compatibleConnectors: [nokiaPopPort],
  maxDataSpeed: '12 Mbps (Full-Speed)',
} as const satisfies DataProtocol;

export const prop_appleDock30Pin = {
  citation: connectorCitation(appleDock30Pin),
  year: '2003',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Apple 30-Pin Dock',
  protocol: 'USB 2.0 High-Speed + FireWire 400',
  organization: 'Apple',
  compatibleConnectors: [appleDock30Pin],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const prop_nikonUcE6 = {
  citation: cite('Nedis camera cable — specifications', 'https://media.distrelec.com/Web/Downloads/_t/ds/Nedis-CCGP60810BK20_eng_tds.pdf#page=1'),
  year: '2003',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Nikon UC-E6',
  protocol: 'USB (device-dependent; USB 2.0 cable available)',
  organization: 'Nikon',
  compatibleConnectors: [nikonUcE6],
  maxDataSpeed: '480 Mbps (cable rating; device-dependent)',
} as const satisfies DataProtocol;

export const prop_motorolaEmu = {
  citation: connectorCitation(motorolaEmu),
  year: 'c. 2004',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Motorola EMU',
  protocol: 'USB 2.0 Full-Speed',
  organization: 'Motorola',
  compatibleConnectors: [motorolaEmu],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_palmMulti = {
  citation: connectorCitation(palmMultiConnector),
  year: '2004',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Palm Multi-Connector',
  protocol: 'USB 1.1 Full-Speed',
  organization: 'Palm',
  compatibleConnectors: [palmMultiConnector],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_seFastPort = {
  citation: connectorCitation(sonyEricssonFastPort),
  year: '2005',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Sony Ericsson Fast Port',
  protocol: 'USB 2.0 Full-Speed',
  organization: 'Sony Ericsson',
  compatibleConnectors: [sonyEricssonFastPort],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_lg18Pin = {
  citation: connectorCitation(lg18Pin),
  year: 'c. 2006',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'LG 18-Pin',
  protocol: 'USB 2.0 Full-Speed',
  organization: 'LG',
  compatibleConnectors: [lg18Pin],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_samsung20Pin = {
  citation: connectorCitation(samsung20Pin),
  year: 'c. 2005',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Samsung 20-Pin',
  protocol: 'USB 2.0 Full-Speed',
  organization: 'Samsung',
  compatibleConnectors: [samsung20Pin],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_xbox360Breakaway = {
  citation: connectorCitation(xbox360Breakaway),
  year: '2005',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Xbox 360 Breakaway',
  protocol: 'USB 2.0 Full-Speed',
  organization: 'Microsoft',
  compatibleConnectors: [xbox360Breakaway],
  maxDataSpeed: '12 Mbps (Full-Speed)',
} as const satisfies DataProtocol;

export const prop_htcExtUsb = {
  citation: connectorCitation(htcExtUsb),
  year: '2006',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'HTC ExtUSB',
  protocol: 'USB 2.0 Full-Speed or High-Speed (model-dependent)',
  organization: 'HTC',
  compatibleConnectors: [htcExtUsb],
  maxDataSpeed: '480 Mbps (HTC Diamond)',
} as const satisfies DataProtocol;

export const prop_eSataP = {
  citation: connectorCitation(eSataP),
  year: '2008',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'eSATAp',
  protocol: 'eSATA + USB 2.0/3.0',
  organization: 'Vendor-specific (no published standard)',
  compatibleConnectors: [eSataP],
  maxDataSpeed: '6 Gbps (eSATA) / 5 Gbps (USB)',
} as const satisfies DataProtocol;

export const prop_olympus12Pin = {
  citation: connectorCitation(olympus12Pin),
  year: 'c. 2004',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Olympus 12-Pin',
  protocol: 'USB 2.0 High-Speed',
  organization: 'Olympus',
  compatibleConnectors: [olympus12Pin],
  maxDataSpeed: '480 Mbps (High-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_mbUsb3Header = {
  citation: connectorCitation(motherboardUsb3Header),
  year: '2010',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'USB 3.0 Header',
  protocol: 'USB 3.0 SuperSpeed',
  organization: 'Intel',
  compatibleConnectors: [motherboardUsb3Header],
  maxDataSpeed: '5 Gbps (SuperSpeed)',
} as const satisfies DataProtocol;

export const prop_galaxyTab30Pin = {
  citation: connectorCitation(samsungGalaxyTab30Pin),
  year: '2010',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Galaxy Tab 30-Pin',
  protocol: 'USB 2.0 High-Speed',
  organization: 'Samsung',
  compatibleConnectors: [samsungGalaxyTab30Pin],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const prop_lightning = {
  citation: connectorCitation(appleLightning),
  year: '2012',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Lightning',
  protocol: 'USB 2.0 High-Speed\n(USB 3 on 2015–2017 iPad Pro)',
  organization: 'Apple',
  compatibleConnectors: [appleLightning],
  maxDataSpeed: '5 Gbps (iPad Pro) / 480 Mbps',
} as const satisfies DataProtocol;

export const prop_samsung11Pin = {
  citation: connectorCitation(samsung11PinMicroUsb),
  year: '2012',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Samsung 11-Pin Micro-USB',
  protocol: 'USB 2.0 High-Speed + MHL',
  organization: 'Samsung',
  compatibleConnectors: [samsung11PinMicroUsb],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const prop_sonyMulti = {
  citation: connectorCitation(sonyMultiPort),
  year: 'c. 2013',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Sony Multi Port',
  protocol: 'USB 2.0 High-Speed',
  organization: 'Sony',
  compatibleConnectors: [sonyMultiPort],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const prop_surfaceConnect = {
  citation: cite('Microsoft Surface Dock 2 — specifications', 'https://learn.microsoft.com/en-us/surface/surface-dock2-overview'),
  year: '2014',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Surface Connect',
  protocol: 'DisplayPort + USB 3.x (dock figures)',
  organization: 'Microsoft',
  compatibleConnectors: [surfaceConnect],
  maxDataSpeed: '10 Gbps (USB, Surface Dock 2)',
} as const satisfies DataProtocol;

export const prop_smartConnector = {
  citation: connectorCitation(appleSmartConnector),
  year: '2015',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Apple Smart Connector',
  protocol: 'Proprietary (undisclosed)',
  organization: 'Apple',
  compatibleConnectors: [appleSmartConnector],
  maxDataSpeed: 'Undisclosed',
} as const satisfies DataProtocol;

export const prop_mbTypeEHeader = {
  citation: connectorCitation(motherboardUsbTypeEHeader),
  year: '2017',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'USB Type-E Header (Key-A)',
  protocol: 'USB 3.1 Gen 2, two SuperSpeed pairs\n(wired for USB 3.2 Gen 2x2)',
  organization: 'USB-IF',
  compatibleConnectors: [motherboardUsbTypeEHeader],
  maxDataSpeed: '20 Gbps (2 × 10 Gbps lanes)',
} as const satisfies DataProtocol;

export const prop_gpmiTypeB = {
  citation: gpmi,
  year: '2025',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'GPMI Type-B',
  protocol: 'GPMI',
  organization: 'SUCA',
  compatibleConnectors: [gpmiTypeB],
  maxDataSpeed: '192 Gbps',
} as const satisfies DataProtocol;

export const prop_displayPort = {
  citation: dpSpeed,
  year: '2006',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'DisplayPort',
  protocol: 'DisplayPort 1.0 to 2.1',
  organization: 'VESA',
  compatibleConnectors: [displayPort],
  maxDataSpeed: '77.37 Gbps (UHBR 20 × 4 lanes)',
} as const satisfies DataProtocol;

export const prop_samsung18Pin = {
  citation: connectorCitation(samsung18Pin),
  year: 'c. 2001',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Samsung 18-Pin',
  protocol: 'Serial / USB (model-dependent)',
  organization: 'Samsung',
  compatibleConnectors: [samsung18Pin],
  maxDataSpeed: 'Unconfirmed',
} as const satisfies DataProtocol;

export const prop_samsung24Pin = {
  citation: connectorCitation(samsung24Pin),
  year: 'c. 2003',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Samsung 24-Pin',
  protocol: 'USB 1.1 Full-Speed',
  organization: 'Samsung',
  compatibleConnectors: [samsung24Pin],
  maxDataSpeed: '12 Mbps (Full-Speed, unconfirmed)',
} as const satisfies DataProtocol;

export const prop_pdmi = {
  citation: connectorCitation(pdmi),
  year: '2010',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'PDMI',
  protocol: 'USB 3.0 SuperSpeed + 2-lane DisplayPort',
  organization: 'CEA (ANSI/CEA-2017-A)',
  compatibleConnectors: [pdmi],
  maxDataSpeed: '5 Gbps (SuperSpeed)',
} as const satisfies DataProtocol;

export const prop_superMhl = {
  citation: connectorCitation(superMhl),
  year: '2015',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'superMHL',
  protocol: 'superMHL, 6 A/V lanes',
  organization: 'MHL Consortium',
  compatibleConnectors: [superMhl],
  maxDataSpeed: '36 Gbps (6 × 6 Gbps lanes)',
} as const satisfies DataProtocol;

export const prop_mbTypeEKeyBHeader = {
  citation: connectorCitation(motherboardUsbTypeEKeyBHeader),
  year: '2017',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'USB Type-E Header (Key-B)',
  protocol: 'USB 3.1 Gen 2, two Standard-A receptacles',
  organization: 'USB-IF',
  compatibleConnectors: [motherboardUsbTypeEKeyBHeader],
  maxDataSpeed: '10 Gbps per receptacle',
} as const satisfies DataProtocol;

export const prop_m12Usb = {
  citation: connectorCitation(m12Usb),
  year: 'Varies',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'M12 USB',
  protocol: 'USB 2.0 (implementation-dependent)',
  organization: 'Various manufacturers',
  compatibleConnectors: [m12Usb],
  maxDataSpeed: '480 Mbps (High-Speed)',
} as const satisfies DataProtocol;

export const prop_usbPogo = {
  citation: connectorCitation(usbPogoMagnetic),
  year: 'Varies',
  marketingIcon: '',
  marketingIconAuthor: '',
  marketingIconLicense: '',
  marketingIconSource: '',
  marketingName: 'Magnetic Pogo-Pin USB',
  protocol: 'USB 2.0 data pins',
  organization: 'Various manufacturers',
  compatibleConnectors: [usbPogoMagnetic],
  maxDataSpeed: 'Not rated by the datasheet',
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
  usb3_2_Gen1x2,
  usb3_2_Gen2x2,
  usb4_Gen2x1,
  usb4_Gen2x2,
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
  prop_mbUsb11Header,
  prop_poweredUsb,
  prop_mbUsb2Header,
  prop_tta24Pin,
  prop_palmUniversal,
  prop_xboxController,
  prop_nokiaPopPort,
  prop_appleDock30Pin,
  prop_nikonUcE6,
  prop_motorolaEmu,
  prop_palmMulti,
  prop_seFastPort,
  prop_lg18Pin,
  prop_samsung20Pin,
  prop_xbox360Breakaway,
  prop_htcExtUsb,
  prop_eSataP,
  prop_olympus12Pin,
  prop_mbUsb3Header,
  prop_galaxyTab30Pin,
  prop_lightning,
  prop_samsung11Pin,
  prop_sonyMulti,
  prop_surfaceConnect,
  prop_smartConnector,
  prop_mbTypeEHeader,
  prop_gpmiTypeB,
  prop_displayPort,
  prop_samsung18Pin,
  prop_samsung24Pin,
  prop_pdmi,
  prop_superMhl,
  prop_mbTypeEKeyBHeader,
  prop_m12Usb,
  prop_usbPogo,
];
