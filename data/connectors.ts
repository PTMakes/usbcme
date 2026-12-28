import type { Connector } from './types';

// ─── Standard Connectors ─────────────────────────────────────────────────────
export const usbTypeA1 = {
  id: 'usb-type-a-1',
  name: 'USB Type-A 1',
  family: 'Type-A',
  sortOrder: 7,
  yearCreated: '1996',
} as const satisfies Connector;

export const usbTypeB1 = {
  id: 'usb-type-b-1',
  name: 'USB Type-B 1',
  family: 'Type-B',
  sortOrder: 11,
  yearCreated: '1996',
} as const satisfies Connector;

export const usbTypeA2 = {
  id: 'usb-type-a-2',
  name: 'USB Type-A 2',
  family: 'Type-A',
  sortOrder: 6,
  yearCreated: '2000',
} as const satisfies Connector;

export const usbTypeB2 = {
  id: 'usb-type-b-2',
  name: 'USB Type-B 2',
  family: 'Type-B',
  sortOrder: 10,
  yearCreated: '2000',
} as const satisfies Connector;

export const usbMiniB2 = {
  id: 'usb-mini-b-2',
  name: 'USB Mini-B 2',
  family: 'Mini',
  sortOrder: 20,
  yearCreated: '2000',
} as const satisfies Connector;

export const usbMiniA2 = {
  id: 'usb-mini-a-2',
  name: 'USB Mini-A 2',
  family: 'Mini',
  sortOrder: 19,
  yearCreated: '2001',
} as const satisfies Connector;

export const usbMiniAB2 = {
  id: 'usb-mini-ab-2',
  name: 'USB Mini-AB 2',
  family: 'Mini',
  sortOrder: 21,
  yearCreated: '2001',
} as const satisfies Connector;

export const usbMicroA2 = {
  id: 'usb-micro-a-2',
  name: 'USB Micro-A 2',
  family: 'Micro',
  sortOrder: 16,
  yearCreated: '2007',
} as const satisfies Connector;

export const usbMicroAB2 = {
  id: 'usb-micro-ab-2',
  name: 'USB Micro-AB 2',
  family: 'Micro',
  sortOrder: 18,
  yearCreated: '2007',
} as const satisfies Connector;

export const usbMicroB2 = {
  id: 'usb-micro-b-2',
  name: 'USB Micro-B 2',
  family: 'Micro',
  sortOrder: 17,
  yearCreated: '2007',
} as const satisfies Connector;

export const usbTypeA3 = {
  id: 'usb-type-a-3',
  name: 'USB Type-A 3',
  family: 'Type-A',
  sortOrder: 4,
  yearCreated: '2008',
} as const satisfies Connector;

export const usbTypeB3 = {
  id: 'usb-type-b-3',
  name: 'USB Type-B 3',
  family: 'Type-B',
  sortOrder: 8,
  yearCreated: '2008',
} as const satisfies Connector;

export const usbMicroA3 = {
  id: 'usb-micro-a-3',
  name: 'USB Micro-A 3',
  family: 'Micro',
  sortOrder: 12,
  yearCreated: '2008',
} as const satisfies Connector;

export const usbMicroAB3 = {
  id: 'usb-micro-ab-3',
  name: 'USB Micro-AB 3',
  family: 'Micro',
  sortOrder: 14,
  yearCreated: '2008',
} as const satisfies Connector;

export const usbMicroB3 = {
  id: 'usb-micro-b-3',
  name: 'USB Micro-B 3',
  family: 'Micro',
  sortOrder: 13,
  yearCreated: '2008',
} as const satisfies Connector;

export const usbTypeC = {
  id: 'usb-type-c',
  name: 'USB Type-C',
  family: 'Type-C',
  sortOrder: 1,
  yearCreated: '2014',
} as const satisfies Connector;

export const usbPdStandardA = {
  id: 'usb-pd-standard-a',
  name: 'USB PD Standard-A',
  family: 'Type-A',
  sortOrder: 5,
  yearCreated: '2012',
} as const satisfies Connector;

export const usbPdStandardB = {
  id: 'usb-pd-standard-b',
  name: 'USB PD Standard-B',
  family: 'Type-B',
  sortOrder: 9,
  yearCreated: '2012',
} as const satisfies Connector;

export const usbPdMicro = {
  id: 'usb-pd-micro',
  name: 'USB PD Micro-A / AB / B',
  family: 'Micro',
  sortOrder: 15,
  yearCreated: '2012',
} as const satisfies Connector;

export const usbTypeCUsb2 = {
  id: 'usb-type-c-usb2',
  name: 'USB Type-C (USB 2.0 Only)',
  family: 'Type-C',
  sortOrder: 2,
  yearCreated: '2014',
} as const satisfies Connector;

export const usbTypeCPowerOnly = {
  id: 'usb-type-c-power-only',
  name: 'USB Type-C (Power Only)',
  family: 'Type-C',
  sortOrder: 3,
  yearCreated: 'c. 2019',
} as const satisfies Connector;

// ─── Proprietary Connectors ───────────────────────────────────────────────────

export const miniDisplayPort = {
  id: 'mini-displayport',
  name: 'Mini-DisplayPort',
  family: 'DisplayPort',
  sortOrder: 7,
  yearCreated: '2008',
} as const satisfies Connector;

export const motherboardUsb11Header = {
  id: 'motherboard-usb-1-1-header',
  name: 'Motherboard USB 1.1 10-Pin Header (Pre-Standard)',
  family: 'Motherboard',
  sortOrder: 5,
  yearCreated: 'c. 1997',
} as const satisfies Connector;

export const poweredUsb = {
  id: 'powered-usb',
  name: 'PoweredUSB',
  family: 'Specialty',
  sortOrder: 37,
  yearCreated: '1998',
} as const satisfies Connector;

export const motherboardUsb2Header = {
  id: 'motherboard-usb-2-header',
  name: 'Motherboard USB 2.0 9-Pin Header',
  family: 'Motherboard',
  sortOrder: 4,
  yearCreated: '2000',
} as const satisfies Connector;

export const tta24Pin = {
  id: 'tta-24-pin',
  name: 'TTA 24-Pin (Korean Standard)',
  family: 'Mobile',
  sortOrder: 33,
  yearCreated: '2001',
} as const satisfies Connector;

export const palmUniversalConnector = {
  id: 'palm-universal-connector',
  name: 'Palm Universal Connector',
  family: 'Palm',
  sortOrder: 28,
  yearCreated: '2001',
} as const satisfies Connector;

export const xboxControllerPort = {
  id: 'xbox-controller-port',
  name: 'Original Xbox Controller Receptacle',
  family: 'Microsoft',
  sortOrder: 19,
  yearCreated: '2001',
} as const satisfies Connector;

export const nokiaPopPort = {
  id: 'nokia-pop-port',
  name: 'Nokia Pop-Port',
  family: 'Mobile',
  sortOrder: 32,
  yearCreated: '2002',
} as const satisfies Connector;

export const appleDock30Pin = {
  id: 'apple-dock-30-pin',
  name: 'Apple 30-Pin Dock',
  family: 'Apple',
  sortOrder: 12,
  yearCreated: '2003',
} as const satisfies Connector;

export const nikonUcE6 = {
  id: 'nikon-uc-e6',
  name: 'Nikon UC-E6 (8-Pin Mini)',
  family: 'Camera',
  sortOrder: 35,
  yearCreated: '2003',
} as const satisfies Connector;

export const motorolaEmu = {
  id: 'motorola-emu',
  name: 'Motorola Enhanced Mini-USB (EMU)',
  family: 'Mobile',
  sortOrder: 31,
  yearCreated: 'c. 2004',
} as const satisfies Connector;

export const palmMultiConnector = {
  id: 'palm-multi-connector',
  name: 'Palm Multi-Connector (Athena)',
  family: 'Palm',
  sortOrder: 27,
  yearCreated: '2004',
} as const satisfies Connector;

export const sonyEricssonFastPort = {
  id: 'sony-ericsson-fast-port',
  name: 'Sony Ericsson Fast Port',
  family: 'Sony',
  sortOrder: 26,
  yearCreated: '2005',
} as const satisfies Connector;

export const lg18Pin = {
  id: 'lg-18-pin',
  name: 'LG 18-Pin',
  family: 'Mobile',
  sortOrder: 30,
  yearCreated: 'c. 2006',
} as const satisfies Connector;

export const samsung20Pin = {
  id: 'samsung-20-pin',
  name: 'Samsung 20-Pin',
  family: 'Samsung',
  sortOrder: 22,
  yearCreated: 'c. 2005',
} as const satisfies Connector;

export const xbox360Breakaway = {
  id: 'xbox-360-breakaway',
  name: 'Xbox 360 Wired Controller Breakaway',
  family: 'Microsoft',
  sortOrder: 18,
  yearCreated: '2005',
} as const satisfies Connector;

export const htcExtUsb = {
  id: 'htc-extusb',
  name: 'HTC ExtUSB',
  family: 'Mobile',
  sortOrder: 29,
  yearCreated: '2006',
} as const satisfies Connector;

export const eSataP = {
  id: 'esatap',
  name: 'eSATAp (eSATA + USB)',
  family: 'Specialty',
  sortOrder: 36,
  yearCreated: '2008',
} as const satisfies Connector;

export const olympus12Pin = {
  id: 'olympus-12-pin',
  name: 'Olympus 12-Pin (CB-USB5/6)',
  family: 'Camera',
  sortOrder: 34,
  yearCreated: 'c. 2004',
} as const satisfies Connector;

export const motherboardUsb3Header = {
  id: 'motherboard-usb-3-header',
  name: 'Motherboard USB 3.0 19-Pin Header',
  family: 'Motherboard',
  sortOrder: 3,
  yearCreated: '2010',
} as const satisfies Connector;

export const samsungGalaxyTab30Pin = {
  id: 'samsung-galaxy-tab-30-pin',
  name: 'Samsung Galaxy Tab 30-Pin',
  family: 'Samsung',
  sortOrder: 21,
  yearCreated: '2010',
} as const satisfies Connector;

export const appleLightning = {
  id: 'apple-lightning',
  name: 'Apple Lightning',
  family: 'Apple',
  sortOrder: 11,
  yearCreated: '2012',
} as const satisfies Connector;

export const samsung11PinMicroUsb = {
  id: 'samsung-11-pin-micro-usb',
  name: 'Samsung 11-Pin Micro-USB',
  family: 'Samsung',
  sortOrder: 20,
  yearCreated: '2012',
} as const satisfies Connector;

export const sonyMultiPort = {
  id: 'sony-multi-port',
  name: 'Sony Multi Port',
  family: 'Sony',
  sortOrder: 25,
  yearCreated: 'c. 2013',
} as const satisfies Connector;

export const surfaceConnect = {
  id: 'surface-connect',
  name: 'Microsoft Surface Connect',
  family: 'Microsoft',
  sortOrder: 17,
  yearCreated: '2014',
} as const satisfies Connector;

export const appleSmartConnector = {
  id: 'apple-smart-connector',
  name: 'Apple Smart Connector',
  family: 'Apple',
  sortOrder: 13,
  yearCreated: '2015',
} as const satisfies Connector;

export const motherboardUsbTypeEHeader = {
  id: 'motherboard-usb-type-e-header',
  name: 'Motherboard USB Type-E Header (Key-A)',
  family: 'Motherboard',
  sortOrder: 1,
  yearCreated: '2017',
} as const satisfies Connector;

export const gpmiTypeB = {
  id: 'gpmi-type-b',
  name: 'GPMI Type-B',
  family: 'A/V & Dock',
  sortOrder: 8,
  yearCreated: '2025',
} as const satisfies Connector;

export const displayPort = {
  id: 'displayport',
  name: 'DisplayPort (Full Size)',
  family: 'DisplayPort',
  sortOrder: 6,
  yearCreated: '2006',
} as const satisfies Connector;

export const magSafe1 = {
  id: 'magsafe-1',
  name: 'Apple MagSafe',
  family: 'Apple',
  sortOrder: 16,
  yearCreated: '2006',
} as const satisfies Connector;

export const magSafe2 = {
  id: 'magsafe-2',
  name: 'Apple MagSafe 2',
  family: 'Apple',
  sortOrder: 15,
  yearCreated: '2012',
} as const satisfies Connector;

export const magSafe3 = {
  id: 'magsafe-3',
  name: 'Apple MagSafe 3',
  family: 'Apple',
  sortOrder: 14,
  yearCreated: '2021',
} as const satisfies Connector;

export const samsung18Pin = {
  id: 'samsung-18-pin',
  name: 'Samsung 18-Pin',
  family: 'Samsung',
  sortOrder: 24,
  yearCreated: 'c. 2001',
} as const satisfies Connector;

export const samsung24Pin = {
  id: 'samsung-24-pin',
  name: 'Samsung 24-Pin (TTA Style)',
  family: 'Samsung',
  sortOrder: 23,
  yearCreated: 'c. 2003',
} as const satisfies Connector;

export const pdmi = {
  id: 'pdmi',
  name: 'PDMI (30-Pin)',
  family: 'A/V & Dock',
  sortOrder: 10,
  yearCreated: '2010',
} as const satisfies Connector;

export const superMhl = {
  id: 'supermhl',
  name: 'superMHL (32-Pin)',
  family: 'A/V & Dock',
  sortOrder: 9,
  yearCreated: '2015',
} as const satisfies Connector;

export const motherboardUsbTypeEKeyBHeader = {
  id: 'motherboard-usb-type-e-key-b-header',
  name: 'Motherboard USB Type-E Header (Key-B)',
  family: 'Motherboard',
  sortOrder: 2,
  yearCreated: '2017',
} as const satisfies Connector;

export const m12Usb = {
  id: 'm12-usb',
  name: 'M12 Circular (USB Wiring)',
  family: 'Specialty',
  sortOrder: 38,
  yearCreated: 'Varies',
} as const satisfies Connector;

export const usbPogoMagnetic = {
  id: 'usb-pogo-magnetic',
  name: 'Magnetic Pogo-Pin USB (4-Pin)',
  family: 'Specialty',
  sortOrder: 39,
  yearCreated: 'Varies',
} as const satisfies Connector;

// ─── Ordered Lists ────────────────────────────────────────────────────────────

export const connectors: Connector[] = [
  usbTypeA1,
  usbTypeB1,
  usbMiniB2,
  usbTypeA2,
  usbTypeB2,
  usbMiniA2,
  usbMiniAB2,
  usbMicroA2,
  usbMicroAB2,
  usbMicroB2,
  usbTypeA3,
  usbTypeB3,
  usbMicroA3,
  usbMicroAB3,
  usbMicroB3,
  usbPdStandardA,
  usbPdStandardB,
  usbPdMicro,
  usbTypeC,
  usbTypeCUsb2,
  usbTypeCPowerOnly,
];

export const proprietaryConnectors: Connector[] = [
  motherboardUsb11Header,
  poweredUsb,
  motherboardUsb2Header,
  tta24Pin,
  palmUniversalConnector,
  xboxControllerPort,
  nokiaPopPort,
  appleDock30Pin,
  nikonUcE6,
  motorolaEmu,
  palmMultiConnector,
  sonyEricssonFastPort,
  lg18Pin,
  samsung20Pin,
  xbox360Breakaway,
  htcExtUsb,
  eSataP,
  miniDisplayPort,
  olympus12Pin,
  motherboardUsb3Header,
  samsungGalaxyTab30Pin,
  appleLightning,
  samsung11PinMicroUsb,
  sonyMultiPort,
  surfaceConnect,
  appleSmartConnector,
  motherboardUsbTypeEHeader,
  gpmiTypeB,
  displayPort,
  magSafe1,
  magSafe2,
  magSafe3,
  samsung18Pin,
  samsung24Pin,
  pdmi,
  superMhl,
  motherboardUsbTypeEKeyBHeader,
  m12Usb,
  usbPogoMagnetic,
];
