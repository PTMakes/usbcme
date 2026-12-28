import { connectorDetails } from './connectorDetails.ts';
import type { ConnectorDrawing } from './types.ts';

type Side = ConnectorDrawing['kind'];

/**
 * Drawings based on estimates sometimes cite a mechanical reference or teardown
 * in preference to the connector's general user manual. The catalog already
 * contains page-specific sources for the remaining mating faces.
 */
const drawingSourceOverrides: Readonly<Record<string, string>> = {
  'motherboard-usb-1-1-header': 'https://pdfcoffee.com/scott-mueller-upgrading-and-repairing-pcs-22nd-edition-2015-que-publishing-pdf-free.html',
  'tta-24-pin': 'https://www.slideserve.com/hien/tta-activities-on-standardization-of-integrated-i',
  'samsung-24-pin': 'https://www.slideserve.com/hien/tta-activities-on-standardization-of-integrated-i',
  'nokia-pop-port': 'https://www.edn.com/wp-content/uploads/2008/09/nokia-9300-bb.pdf#page=25',
  'samsung-11-pin-micro-usb': 'https://www.quartz1.com/price/PIC/133Q1265000.pdf#page=1',
  'sony-multi-port': 'https://www.hardwarebook.info/Sony_Multi_Terminal',
  'surface-connect': 'https://dancharblog.wordpress.com/2015/06/16/surface-pro-3-landscape-docking-station-teardown-part-2/',
  'gpmi-type-b': 'https://www.hisilicon.com/cn/techtalk/gpmi',
  'pdmi': 'https://en.wikipedia.org/wiki/PDMI',
};

export function drawingSourceUrl(id: string, side: Side): string {
  const override = drawingSourceOverrides[id];
  if (override) return override;

  const { docs } = connectorDetails[id];
  const drawingDoc = docs.find((doc) => {
    const label = doc.label.toLowerCase();
    return label.includes(side) || (side === 'receptacle' && label.includes('header'));
  });
  return (drawingDoc ?? docs[0]).url;
}
