import type { MetadataRoute } from 'next';
import { areas, todasAsCarreiras } from '@/content/index';

const BASE = 'https://roadmap.dev.br';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/busca`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/certificacoes`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/comparar`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const areaPages: MetadataRoute.Sitemap = areas.map((area) => ({
    url: `${BASE}/area/${area.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const carreiraPages: MetadataRoute.Sitemap = todasAsCarreiras().map((c) => ({
    url: `${BASE}/carreira/${c.slug}`,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticPages, ...areaPages, ...carreiraPages];
}
