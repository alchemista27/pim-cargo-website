import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';
import { POPULAR_ROUTES } from '@/data/routes';
import { localizedPath } from '@/lib/seo';

const STATIC_PATHS: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
}[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/dump-truck-rental', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/box-rental', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/refrigerated-rental', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/relocation-service', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/warehouse-service', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/lubricant-sales-agent', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/cargo', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/project-cargo', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/special-handling-cargo', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/b2b-cargo', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/news', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/article-cdd-vs-cdl', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-box-rental', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-refrigerated-rental', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-office-relocation', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-warehouse-storage', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-lubricant', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-fcl-vs-lcl', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-cargo-tracking', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-project-cargo', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/article-special-handling', priority: 0.7, changeFrequency: 'monthly' },
  ...POPULAR_ROUTES.map((r) => ({
    path: r.slug,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  })),
  { path: '/terms', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.4, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const item of STATIC_PATHS) {
    const idUrl = `${SITE_URL}${localizedPath(item.path, 'id')}`;
    const enUrl = `${SITE_URL}${localizedPath(item.path, 'en')}`;
    const alternates = {
      languages: {
        'id-ID': idUrl,
        en: enUrl,
        'x-default': idUrl,
      },
    };
    entries.push({
      url: idUrl,
      lastModified,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
      alternates,
    });
    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: item.changeFrequency,
      priority: Math.max(0.3, Number((item.priority - 0.05).toFixed(2))),
      alternates,
    });
  }

  return entries;
}
