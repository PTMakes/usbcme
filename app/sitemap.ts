import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://usbcme.com/', changeFrequency: 'monthly', priority: 1.0 },
    { url: 'https://usbcme.com/shop', changeFrequency: 'monthly', priority: 0.5 },
    { url: 'https://usbcme.com/about', changeFrequency: 'yearly', priority: 0.4 },
  ];
}
