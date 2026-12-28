import type { ConnectorDimension } from './types';

const usb2 = 'https://0x04.net/~mwk/doc/usb/usb_20/ecn1-usb20-miniB-revd.pdf';
const typeC = 'https://www.usb.org/sites/default/files/USB%20Type-C%20Spec%20R2.0%20-%20August%202019.pdf#page=41';
const intel = 'https://www.intel.com/content/dam/doc/technical-specification/usb3-internal-connector-cable-specification.pdf#page=19';
const tta = 'https://www.slideserve.com/hien/tta-activities-on-standardization-of-integrated-i';
const magsafe = 'https://www.wandkey.com/magsafe-3-vs-magsafe-2/';
const micro = (kind: 'plug' | 'receptacle', source: string): ConnectorDimension => ({
  kind, widthMm: kind === 'plug' ? 6.85 : 6.9, heightMm: kind === 'plug' ? 1.8 : 1.85,
  basis: 'mating-face', status: 'approximate', source,
  note: 'Estimated from compatibility with USB Micro-B; proprietary tolerances are unavailable.',
});

/**
 * Research supplements to the drawing geometry. Each entry describes the actual
 * measurement datum. Product bodies, mounting envelopes and mating faces differ.
 */
export const connectorDimensionOverrides: Readonly<Record<string, readonly ConnectorDimension[]>> = {
  'usb-type-c-power-only': [
    { kind: 'plug', widthMm: 8.25, heightMm: 2.4, depthMm: 6.51, basis: 'mating-face', status: 'documented', source: typeC,
      note: 'Nine-contact power-only sink captive-cable plug, same shell as full-featured Type-C.' },
  ],
  'motherboard-usb-1-1-header': [
    { kind: 'receptacle', widthMm: 12.7, heightMm: 5.08, basis: 'body', status: 'approximate',
      source: 'https://pdfcoffee.com/scott-mueller-upgrading-and-repairing-pcs-22nd-edition-2015-que-publishing-pdf-free.html',
      note: 'Typical 2 × 5 unshrouded 2.54 mm pitch header envelope; early motherboard layouts varied.' },
  ],
  'motherboard-usb-3-header': [
    { kind: 'receptacle', widthMm: 22.65, heightMm: 7, basis: 'body', status: 'documented', source: intel,
      note: 'Intel figure 3-2 reference housing width and PCB envelope; vendor bodies vary.' },
    { kind: 'plug', widthMm: 20.65, heightMm: 5.2, basis: 'body', status: 'approximate',
      source: 'https://electronics.stackexchange.com/questions/347939/usb3-0-internal-header-connectors',
      note: 'Reported cable-side body measurements; use Intel figure 3-2 for engineering.' },
  ],
  'tta-24-pin': [
    { kind: 'receptacle', widthMm: 16.3, heightMm: 3, basis: 'body', status: 'documented', source: tta,
      note: 'TTA standardization presentation gives socket size; detailed mating opening tolerances unavailable.' },
  ],
  'samsung-24-pin': [
    { kind: 'receptacle', widthMm: 16.3, heightMm: 3, basis: 'body', status: 'approximate', source: tta,
      note: 'Shared TTA-style socket size; applicable only to Samsung models using that interface.' },
  ],
  'sony-ericsson-fast-port': [
    { kind: 'receptacle', widthMm: 20, heightMm: 5, basis: 'mating-face', status: 'approximate',
      source: 'https://en.wikipedia.org/wiki/FastPort', note: 'Commonly reported phone-side connector size.' },
  ],
  'motorola-emu': [
    { kind: 'receptacle', widthMm: 6.9, heightMm: 3.1, basis: 'mating-face', status: 'documented', source: `${usb2}#page=19`,
      note: 'Standard Mini-B physical interface used by early EMU devices; later EMU implementations used Micro-B.' },
    { kind: 'plug', widthMm: 6.8, heightMm: 3, basis: 'mating-face', status: 'documented', source: `${usb2}#page=25`,
      note: 'Mini-B interface, with Motorola accessory identification on ID pin.' },
  ],
  'htc-extusb': [
    { kind: 'receptacle', widthMm: 6.9, heightMm: 3.1, basis: 'mating-face', status: 'approximate',
      source: 'https://amazingdiy.wordpress.com/2011/07/13/htc-connector-repairs/',
      note: 'Estimated from Mini-B compatibility. Proprietary 11-contact keyed opening dimensions unavailable.' },
  ],
  'samsung-11-pin-micro-usb': [
    micro('receptacle', 'https://git.zx2c4.com/linux-dev/tree/Documentation/devicetree/bindings/connector/samsung%2Cusb-connector-11pin.txt?id=064841ccfc49b2315dc0b797239862d3a343aa07'),
  ],
  'sony-multi-port': [
    micro('receptacle', 'https://www.hardwarebook.info/Sony_Multi_Terminal'),
  ],
  'esatap': [
    { kind: 'receptacle', widthMm: 20.42, heightMm: 7.7, basis: 'body', status: 'documented',
      source: 'https://asset.conrad.com/media10/add/160267/c1/-/gl/000772269DS01/datablad-772269-delock-65285-65285-bus-inbouw-horizontaal-esatap-usb-30-1-stuks.pdf#page=2',
      note: 'Delock USB 3.0/eSATAp combo component envelope; 5 V and 12 V versions vary.' },
  ],
  'apple-dock-30-pin': [
    { kind: 'plug', widthMm: 26.1, heightMm: 5.7, basis: 'body', status: 'approximate',
      source: 'https://forums.macrumors.com/threads/anyone-know-the-size-of-a-30-pin-dock-connector.954932/',
      note: 'Reported connector size from a user forum; measurement datum unspecified. Mating shell dimensions remain unavailable.' },
  ],
  'apple-lightning': [
    { kind: 'plug', widthMm: 6.7, heightMm: 1.5, depthMm: 7.7, basis: 'mating-face', status: 'approximate',
      source: 'https://cablebin.com/connectors/lightning/', note: 'Commonly reported blade dimensions; Apple publishes accessory clearances.' },
  ],
  'surface-connect': [
    { kind: 'plug', widthMm: 40, heightMm: 6, basis: 'body', status: 'approximate',
      source: 'https://www.visguy.com/2014/07/08/on-the-road-with-surface-pro-3/',
      note: 'Surface Pro 3 cable-end drum measured approximately 40 × 6 mm; mating tab projects approximately 4 mm. Contact opening size unavailable.' },
  ],
  'apple-smart-connector': [
    { kind: 'receptacle', widthMm: 13.9, heightMm: 3.96, basis: 'contact-span', status: 'documented',
      source: 'https://developer.apple.com/download/files/accessories/dimensional-drawings/ipad-pro-11-inch-4th-generation.pdf#page=3',
      note: 'iPad Pro 11-inch (4th generation), 2 × 4.97 mm spacing plus 3.96 mm enclosure opening. M4 uses 5.27 mm pitch and 4.26 mm openings.' },
  ],
  'magsafe-1': [
    { kind: 'plug', widthMm: 12.5, heightMm: 5, depthMm: 7.4, basis: 'body', status: 'approximate',
      source: 'https://manuals.plus/m/d967b4a61053addfeee062d6f7f8b032fe5ed33b93f9db2210a1d7fd8ed6e35b',
      note: 'Third-party adapter tip size; original Apple receptacle opening dimensions unavailable.' },
  ],
  'magsafe-2': [
    { kind: 'plug', widthMm: 17.07, heightMm: 5.33, depthMm: 12.92, basis: 'body', status: 'approximate', source: magsafe,
      note: 'Third-party measured charging connector body; mating tip dimensions unavailable.' },
  ],
  'magsafe-3': [
    { kind: 'plug', widthMm: 18.78, heightMm: 4.5, depthMm: 13.21, basis: 'body', status: 'approximate', source: magsafe,
      note: 'Third-party measured charging connector body; mating tip dimensions unavailable.' },
  ],
  'pdmi': [
    { kind: 'receptacle', widthMm: 22, heightMm: 2.5, basis: 'mating-face', status: 'approximate',
      source: 'https://en.wikipedia.org/wiki/PDMI', note: 'Commonly reported nominal opening; ANSI/CEA-2017-A mechanical drawing unavailable.' },
  ],
  'm12-usb': [
    { kind: 'receptacle', widthMm: 12, heightMm: 12, basis: 'thread', status: 'documented',
      source: 'https://www.we-online.com/components/products/datasheet/643362100405.pdf#page=1',
      note: 'M12 × 1 nominal coupling thread. Housing diameter varies; USB pin assignment is vendor-specific.' },
    { kind: 'plug', widthMm: 12, heightMm: 12, basis: 'thread', status: 'documented',
      source: 'https://www.we-online.com/components/products/datasheet/643612120305.pdf#page=1',
      note: 'M12 × 1 nominal coupling thread; not the plug body diameter.' },
  ],
};

/** Plug/receptacle types that the standard does not define. */
export const absentConnectorSides: Readonly<Record<string, 'plug' | 'receptacle'>> = {
  'usb-mini-ab-2': 'plug',
  'usb-micro-a-2': 'receptacle',
  'usb-micro-ab-2': 'plug',
  'usb-micro-a-3': 'receptacle',
  'usb-micro-ab-3': 'plug',
};

/** Axial dimensions of standard USB mating interfaces, cross-checked against
 * the USB hardware reference table and the specifications named in the art.
 * For plugs, depth is the minimum exposed mating length.
 */
export const usbMatingDepths: Readonly<Record<string, readonly [number, number]>> = {
  'usb-type-a-1': [8.88, 11.75],
  'usb-type-b-1': [8.88, 11.75],
  'usb-type-a-2': [8.88, 11.75],
  'usb-type-b-2': [8.88, 11.75],
  'usb-type-a-3': [8.88, 11.75],
  'usb-type-b-3': [8.88, 11.75],
  'usb-mini-b-2': [5.5, 6.8],
  'usb-micro-a-2': [3.5, 5.4],
  'usb-micro-ab-2': [3.5, 5.4],
  'usb-micro-b-2': [3.5, 5.4],
  'usb-micro-a-3': [3.5, 5.4],
  'usb-micro-ab-3': [3.5, 5.4],
  'usb-micro-b-3': [3.5, 5.4],
  'usb-pd-standard-a': [8.88, 11.75],
  'usb-pd-standard-b': [8.88, 11.75],
  'usb-pd-micro': [3.5, 5.4],
  'usb-type-c': [6.2, 6.51],
  'usb-type-c-usb2': [6.2, 6.51],
  'usb-type-c-power-only': [6.2, 6.51],
};
