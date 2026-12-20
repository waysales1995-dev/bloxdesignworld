import type { MetadataRoute } from 'next';
import { guides } from '@/data/guides';
import { worlds } from '@/data/worlds';

const BASE_URL = 'https://bloxdesignworld.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    '',
    '/worlds',
    '/tools',
    '/tools/robux-tax-calculator',
    '/tools/rebirth-payback-calculator',
    '/tools/egg-hatch-odds-calculator',
    '/tools/gamepass-value-calculator',
    '/guides',
    '/gear',
    '/studio',
    '/disclosure',
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '' || path === '/tools' ? ('weekly' as const) : ('monthly' as const),
    priority: path === '' ? 1 : path.startsWith('/tools/') ? 0.9 : 0.8,
  }));

  const worldRoutes = worlds.map((w) => ({
    url: `${BASE_URL}/worlds/${w.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const guideRoutes = guides.map((g) => ({
    url: `${BASE_URL}/guides/${g.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...worldRoutes, ...guideRoutes];
}
