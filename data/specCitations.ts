import { connectorDetails } from './connectorDetails';
import type { Connector, SpecCitation } from './types';

export const cite = (label: string, url: string, note?: string): SpecCitation => ({ label, url, note });
export const usb2Speed = cite('USB 2.0 specification — signaling rates', 'https://www.alsa-project.org/files/pub/datasheets/usb/usb_20.pdf#page=45');
export const usb3Speed = cite('USB 3.2 specification — Table 3-1 & Figure 3-2', 'https://usb.org/usb-32-0', 'Preview captured from the official USB 3.2 Revision 1.1 specification (June 2022), pp. 17 and 19.');
export const usb4Speed = cite('TI USB design guide — USB4 signaling rates', 'https://www.ti.com/lit/eb/slyy228/slyy228.pdf#page=41');
export const typeCCurrent = cite('USB Type-C specification — current advertisement', 'https://www.usb.org/sites/default/files/USB%20Type-C%20Spec%20R2.0%20-%20August%202019_0.pdf#page=34');
export const bc12Current = cite('USB Battery Charging 1.2 — Table 5-2 Currents', 'https://usb.org/document-library/battery-charging-v12-spec-and-adopters-agreement', 'Preview captured from the official BC 1.2 specification (March 2012), p. 45. Allowed PD current draw from a Charging Port is 1.5 A.');
export const typeCAccessory = cite('USB Type-C specification', 'https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/196/USB-Type_2D00_C-Spec-R2.4-_2D00_-October-2024.pdf#page=47', 'Refer to the accessory mode sections for signaling details.');
export const pdLegacy = cite('TI USB Power Delivery — power profiles and rules', 'https://www.ti.com/lit/an/slva782/slva782.pdf#page=2');
export const pdEpr = cite('USB Power Delivery 3.1 — power rules', 'https://hwwiki.net/lib/exe/fetch.php?media=%E6%A0%87%E5%87%86%3Ausb%3Apd%3Ausb_pd_r3_1_v1.4_2022-04.pdf#page=90');
export const pd32Avs = cite('USB Power Delivery 3.2 — Tables 4.2–4.4 (PPS & AVS)', 'https://usb.org/document-library/usb-power-delivery#avs', 'Preview captured from the official USB PD R3.2 V1.2 specification (January 2026), p. 53.');
export const dpSpeed = cite('VESA — DisplayPort bandwidth', 'https://vesa.org/displayport-developer/why-displayport/');
export const thunderbolt = cite('Intel — Thunderbolt technology', 'https://www.intel.com/content/www/us/en/architecture-and-technology/thunderbolt/overview.html');
export const gpmi = cite('HiSilicon — GPMI', 'https://www.hisilicon.com/cn/techtalk/gpmi');

export function connectorCitation(connector: Connector): SpecCitation {
  const doc = connectorDetails[connector.id].docs[0];
  return cite(doc.label, doc.url, 'Related connector documentation. The displayed limit may be inferred from the interface or an example device; an exact rating has not been independently confirmed in this source.');
}
