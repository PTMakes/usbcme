import type { Connector } from './types';

// ─── Standard Connectors ─────────────────────────────────────────────────────
// Note: usbTypeA1 originally had Color(0x00861414) in Flutter — zero alpha (transparent).
// Treated as opaque #861414 here since a transparent color chip serves no purpose.

export const usbTypeA1 = {
  id: 'usb-type-a-1',
  name: 'USB Type-A 1',
  yearCreated: '1996',
  imagePath: '/images/connectors/1996_USB_Type-A_1.svg',
  imageAuthor: 'Nicola02nb',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-A_receptacle_White.svg',
  color: '#861414',
} as const satisfies Connector;

export const usbTypeB1 = {
  id: 'usb-type-b-1',
  name: 'USB Type-B 1',
  yearCreated: '1996',
  imagePath: '/images/connectors/1996_USB_Type-B_1.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-B_receptacle.svg',
  color: '#6B7280',
} as const satisfies Connector;

export const usbTypeA2 = {
  id: 'usb-type-a-2',
  name: 'USB Type-A 2',
  yearCreated: '2000',
  imagePath: '/images/connectors/2000_USB_Type-A_2.svg',
  imageAuthor: 'Nicola02nb',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-A_receptacle_Black.svg',
  color: '#6B7280',
} as const satisfies Connector;

export const usbTypeB2 = {
  id: 'usb-type-b-2',
  name: 'USB Type-B 2',
  yearCreated: '2000',
  imagePath: '/images/connectors/2000_USB_Type-B_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-B_receptacle.svg',
  color: '#6B7280',
} as const satisfies Connector;

export const usbMiniB2 = {
  id: 'usb-mini-b-2',
  name: 'USB Mini-B 2',
  yearCreated: '2000',
  imagePath: '/images/connectors/2000_USB_Mini-B_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Mini-B_receptacle.svg',
  color: '#10B981',
} as const satisfies Connector;

export const usbMiniA2 = {
  id: 'usb-mini-a-2',
  name: 'USB Mini-A 2',
  yearCreated: '2001',
  imagePath: '/images/connectors/2001_USB_Mini-A_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Mini-A_receptacle.svg',
  color: '#059669',
} as const satisfies Connector;

export const usbMiniAB2 = {
  id: 'usb-mini-ab-2',
  name: 'USB Mini-AB 2',
  yearCreated: '2001',
  imagePath: '/images/connectors/2001_USB_Mini-AB_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Mini-AB_receptacle.svg',
  color: '#0D9488',
} as const satisfies Connector;

export const usbMicroA2 = {
  id: 'usb-micro-a-2',
  name: 'USB Micro-A 2',
  yearCreated: '2007',
  imagePath: '/images/connectors/2007_USB_Micro-A_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Micro-A.svg',
  color: '#60A5FA',
} as const satisfies Connector;

export const usbMicroAB2 = {
  id: 'usb-micro-ab-2',
  name: 'USB Micro-AB 2',
  yearCreated: '2007',
  imagePath: '/images/connectors/2007_USB_Micro-AB_2.svg',
  imageAuthor: 'Fred the Oyster',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Micro-AB_receptacle.svg',
  color: '#818CF8',
} as const satisfies Connector;

export const usbMicroB2 = {
  id: 'usb-micro-b-2',
  name: 'USB Micro-B 2',
  yearCreated: '2007',
  imagePath: '/images/connectors/2007_USB_Micro-B_2.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Micro_B_receptacle_pinout.svg',
  color: '#3B82F6',
} as const satisfies Connector;

export const usbTypeA3 = {
  id: 'usb-type-a-3',
  name: 'USB Type-A 3',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_USB_Type-A_3.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Type-A_receptacle_blue.svg',
  color: '#3B82F6',
} as const satisfies Connector;

export const usbTypeB3 = {
  id: 'usb-type-b-3',
  name: 'USB Type-B 3',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_USB_Type-B_3.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Type-B_receptacle_blue.svg',
  color: '#8B5CF6',
} as const satisfies Connector;

export const usbMicroA3 = {
  id: 'usb-micro-a-3',
  name: 'USB Micro-A 3',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_USB_Micro-A_3.svg',
  imageAuthor: 'Niridya',
  imageLicense: 'CC0 1.0 (Public Domain)',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Micro-A.svg',
  color: '#4F46E5',
} as const satisfies Connector;

export const usbMicroAB3 = {
  id: 'usb-micro-ab-3',
  name: 'USB Micro-AB 3',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_USB_Micro-AB_3.svg',
  imageAuthor: 'Rbalieiro',
  imageLicense: 'CC0 1.0 (Public Domain)',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_micro_AB_SuperSpeed.svg',
  color: '#7C3AED',
} as const satisfies Connector;

export const usbMicroB3 = {
  id: 'usb-micro-b-3',
  name: 'USB Micro-B 3',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_USB_Micro-B_3.svg',
  imageAuthor: 'IngenieroLoco',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_3.0_Micro-B_receptacle.svg',
  color: '#2563EB',
} as const satisfies Connector;

export const usbTypeC = {
  id: 'usb-type-c',
  name: 'USB Type-C',
  yearCreated: '2014',
  imagePath: '/images/connectors/2014_USB_Type-C.svg',
  imageAuthor: 'Chindi.ap',
  imageLicense: 'CC BY-SA 4.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:USB_Type-C_Receptacle_Pinout.svg',
  color: '#00D4FF',
} as const satisfies Connector;

export const usbPdStandardA = {
  id: 'usb-pd-standard-a',
  name: 'USB PD Standard-A',
  yearCreated: '2012',
  color: '#34D399',
} as const satisfies Connector;

export const usbPdStandardB = {
  id: 'usb-pd-standard-b',
  name: 'USB PD Standard-B',
  yearCreated: '2012',
  color: '#10B981',
} as const satisfies Connector;

export const usbPdMicro = {
  id: 'usb-pd-micro',
  name: 'USB PD Micro-A / AB / B',
  yearCreated: '2012',
  color: '#059669',
} as const satisfies Connector;

export const usbTypeCUsb2 = {
  id: 'usb-type-c-usb2',
  name: 'USB Type-C (USB 2.0 Only)',
  yearCreated: '2014',
  color: '#38BDF8',
} as const satisfies Connector;

export const usbTypeCPowerOnly = {
  id: 'usb-type-c-power-only',
  name: 'USB Type-C (Power Only)',
  yearCreated: 'c. 2019',
  color: '#0EA5E9',
} as const satisfies Connector;

// ─── Proprietary Connectors ───────────────────────────────────────────────────

export const miniDisplayPort = {
  id: 'mini-displayport',
  name: 'Mini-DisplayPort',
  yearCreated: '2008',
  imagePath: '/images/connectors/2008_Mini-DisplayPort.svg',
  imageAuthor: 'Tosaka',
  imageLicense: 'CC BY 3.0',
  imageSource: 'https://commons.wikimedia.org/wiki/File:Mini_DisplayPort_(connector).PNG',
  color: '#EC4899',
} as const satisfies Connector;

export const motherboardUsb11Header = {
  id: 'motherboard-usb-1-1-header',
  name: 'Motherboard USB 1.1 10-Pin Header (Pre-Standard)',
  yearCreated: 'c. 1997',
  color: '#6B7280',
} as const satisfies Connector;

export const poweredUsb = {
  id: 'powered-usb',
  name: 'PoweredUSB',
  yearCreated: '1998',
  color: '#B45309',
} as const satisfies Connector;

export const motherboardUsb2Header = {
  id: 'motherboard-usb-2-header',
  name: 'Motherboard USB 2.0 9-Pin Header',
  yearCreated: '2000',
  color: '#9CA3AF',
} as const satisfies Connector;

export const tta24Pin = {
  id: 'tta-24-pin',
  name: 'TTA 24-Pin (Korean Standard)',
  yearCreated: '2001',
  color: '#0EA5E9',
} as const satisfies Connector;

export const palmUniversalConnector = {
  id: 'palm-universal-connector',
  name: 'Palm Universal Connector',
  yearCreated: '2001',
  color: '#7C3AED',
} as const satisfies Connector;

export const xboxControllerPort = {
  id: 'xbox-controller-port',
  name: 'Original Xbox Controller Port',
  yearCreated: '2001',
  color: '#16A34A',
} as const satisfies Connector;

export const nokiaPopPort = {
  id: 'nokia-pop-port',
  name: 'Nokia Pop-Port',
  yearCreated: '2002',
  color: '#1E40AF',
} as const satisfies Connector;

export const appleDock30Pin = {
  id: 'apple-dock-30-pin',
  name: 'Apple 30-Pin Dock',
  yearCreated: '2003',
  color: '#D1D5DB',
} as const satisfies Connector;

export const nikonUcE6 = {
  id: 'nikon-uc-e6',
  name: 'Nikon UC-E6 (8-Pin Mini)',
  yearCreated: '2003',
  color: '#FACC15',
} as const satisfies Connector;

export const motorolaEmu = {
  id: 'motorola-emu',
  name: 'Motorola Enhanced Mini-USB (EMU)',
  yearCreated: 'c. 2004',
  color: '#0F766E',
} as const satisfies Connector;

export const palmMultiConnector = {
  id: 'palm-multi-connector',
  name: 'Palm Multi-Connector (Athena)',
  yearCreated: '2004',
  color: '#A855F7',
} as const satisfies Connector;

export const sonyEricssonFastPort = {
  id: 'sony-ericsson-fast-port',
  name: 'Sony Ericsson Fast Port',
  yearCreated: '2005',
  color: '#84CC16',
} as const satisfies Connector;

export const lg18Pin = {
  id: 'lg-18-pin',
  name: 'LG 18-Pin',
  yearCreated: 'c. 2006',
  color: '#BE185D',
} as const satisfies Connector;

export const samsung20Pin = {
  id: 'samsung-20-pin',
  name: 'Samsung 20-Pin',
  yearCreated: 'c. 2005',
  color: '#1E3A8A',
} as const satisfies Connector;

export const xbox360Breakaway = {
  id: 'xbox-360-breakaway',
  name: 'Xbox 360 Wired Controller Breakaway',
  yearCreated: '2005',
  color: '#22C55E',
} as const satisfies Connector;

export const htcExtUsb = {
  id: 'htc-extusb',
  name: 'HTC ExtUSB',
  yearCreated: '2006',
  color: '#65A30D',
} as const satisfies Connector;

export const eSataP = {
  id: 'esatap',
  name: 'eSATAp (eSATA + USB)',
  yearCreated: '2008',
  color: '#DC2626',
} as const satisfies Connector;

export const olympus12Pin = {
  id: 'olympus-12-pin',
  name: 'Olympus 12-Pin (CB-USB5/6)',
  yearCreated: 'c. 2004',
  color: '#4338CA',
} as const satisfies Connector;

export const motherboardUsb3Header = {
  id: 'motherboard-usb-3-header',
  name: 'Motherboard USB 3.0 19-Pin Header',
  yearCreated: '2010',
  color: '#2563EB',
} as const satisfies Connector;

export const samsungGalaxyTab30Pin = {
  id: 'samsung-galaxy-tab-30-pin',
  name: 'Samsung Galaxy Tab 30-Pin',
  yearCreated: '2010',
  color: '#60A5FA',
} as const satisfies Connector;

export const appleLightning = {
  id: 'apple-lightning',
  name: 'Apple Lightning',
  yearCreated: '2012',
  color: '#F3F4F6',
} as const satisfies Connector;

export const samsung11PinMicroUsb = {
  id: 'samsung-11-pin-micro-usb',
  name: 'Samsung 11-Pin Micro-USB',
  yearCreated: '2012',
  color: '#1D4ED8',
} as const satisfies Connector;

export const sonyMultiPort = {
  id: 'sony-multi-port',
  name: 'Sony Multi Port',
  yearCreated: 'c. 2013',
  color: '#F59E0B',
} as const satisfies Connector;

export const surfaceConnect = {
  id: 'surface-connect',
  name: 'Microsoft Surface Connect',
  yearCreated: '2014',
  color: '#64748B',
} as const satisfies Connector;

export const appleSmartConnector = {
  id: 'apple-smart-connector',
  name: 'Apple Smart Connector',
  yearCreated: '2015',
  color: '#E5E7EB',
} as const satisfies Connector;

export const motherboardUsbTypeEHeader = {
  id: 'motherboard-usb-type-e-header',
  name: 'Motherboard USB Type-E Header (Key-A)',
  yearCreated: '2017',
  color: '#06B6D4',
} as const satisfies Connector;

export const gpmiTypeB = {
  id: 'gpmi-type-b',
  name: 'GPMI Type-B',
  yearCreated: '2025',
  color: '#E11D48',
} as const satisfies Connector;

export const displayPort = {
  id: 'displayport',
  name: 'DisplayPort (Full Size)',
  yearCreated: '2006',
  color: '#F472B6',
} as const satisfies Connector;

export const magSafe1 = {
  id: 'magsafe-1',
  name: 'Apple MagSafe',
  yearCreated: '2006',
  color: '#CBD5E1',
} as const satisfies Connector;

export const magSafe2 = {
  id: 'magsafe-2',
  name: 'Apple MagSafe 2',
  yearCreated: '2012',
  color: '#CBD5E1',
} as const satisfies Connector;

export const magSafe3 = {
  id: 'magsafe-3',
  name: 'Apple MagSafe 3',
  yearCreated: '2021',
  color: '#E2E8F0',
} as const satisfies Connector;

export const samsung18Pin = {
  id: 'samsung-18-pin',
  name: 'Samsung 18-Pin',
  yearCreated: 'c. 2001',
  color: '#1E40AF',
} as const satisfies Connector;

export const samsung24Pin = {
  id: 'samsung-24-pin',
  name: 'Samsung 24-Pin (TTA Style)',
  yearCreated: 'c. 2003',
  color: '#1D4ED8',
} as const satisfies Connector;

export const pdmi = {
  id: 'pdmi',
  name: 'PDMI (30-Pin)',
  yearCreated: '2010',
  color: '#14B8A6',
} as const satisfies Connector;

export const superMhl = {
  id: 'supermhl',
  name: 'superMHL (32-Pin)',
  yearCreated: '2015',
  color: '#8B5CF6',
} as const satisfies Connector;

export const motherboardUsbTypeEKeyBHeader = {
  id: 'motherboard-usb-type-e-key-b-header',
  name: 'Motherboard USB Type-E Header (Key-B)',
  yearCreated: '2017',
  color: '#22D3EE',
} as const satisfies Connector;

export const m12Usb = {
  id: 'm12-usb',
  name: 'M12 Circular (USB Wiring)',
  yearCreated: 'Varies',
  color: '#94A3B8',
} as const satisfies Connector;

export const usbPogoMagnetic = {
  id: 'usb-pogo-magnetic',
  name: 'Magnetic Pogo-Pin USB (4-Pin)',
  yearCreated: 'Varies',
  color: '#A3E635',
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
