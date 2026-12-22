import type { Metadata } from 'next';
import { SITE_INFO, SITE_URL, type Lang } from '@/data/site';

interface PageMetaInput {
  path: string;
  title: string;
  description: string;
  lang: Lang;
  image?: string;
  type?: 'website' | 'article';
}

export function localizedPath(cleanPath: string, lang: Lang): string {
  const normalized = cleanPath === '/' ? '' : cleanPath.replace(/\/$/, '');
  if (lang === 'en') {
    return normalized ? `/en${normalized}` : '/en';
  }
  return normalized || '/';
}

export function buildPageMetadata({
  path,
  title,
  description,
  lang,
  image,
  type = 'website',
}: PageMetaInput): Metadata {
  const idUrl = `${SITE_URL}${localizedPath(path, 'id')}`;
  const enUrl = `${SITE_URL}${localizedPath(path, 'en')}`;
  const canonicalUrl = lang === 'id' ? idUrl : enUrl;
  const ogImageUrl = `${SITE_URL}${image || SITE_INFO.ogImage}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'id-ID': idUrl,
        en: enUrl,
        'x-default': idUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_INFO.shortName,
      locale: lang === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: lang === 'id' ? ['en_US'] : ['id_ID'],
      type,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
