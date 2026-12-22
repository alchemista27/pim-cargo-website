import { SITE_INFO, SITE_URL, type Lang } from '@/data/site';
import { localizedPath } from './seo';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_INFO.brandName,
    alternateName: SITE_INFO.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}${SITE_INFO.logoSrc}`,
    image: `${SITE_URL}${SITE_INFO.ogImage}`,
    telephone: SITE_INFO.phoneE164,
    email: SITE_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_INFO.addressParts.streetAddress,
      addressLocality: SITE_INFO.addressParts.addressLocality,
      addressRegion: SITE_INFO.addressParts.addressRegion,
      addressCountry: SITE_INFO.addressParts.addressCountry,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Indonesia',
    },
    openingHours: 'Mo-Su 00:00-23:59',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_INFO.phoneE164,
        contactType: 'customer service',
        availableLanguage: ['Indonesian', 'English'],
        areaServed: 'ID',
      },
    ],
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  lang,
  image,
}: {
  name: string;
  description: string;
  path: string;
  lang: Lang;
  image?: string;
}) {
  const url = `${SITE_URL}${localizedPath(path, lang)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url,
    provider: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_INFO.brandName,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Indonesia',
    },
    ...(image ? { image: `${SITE_URL}${image}` } : {}),
  };
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema({
  headline,
  description,
  path,
  lang,
  image,
}: {
  headline: string;
  description: string;
  path: string;
  lang: Lang;
  image?: string;
}) {
  const url = `${SITE_URL}${localizedPath(path, lang)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    inLanguage: lang === 'id' ? 'id-ID' : 'en',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_INFO.brandName,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_INFO.brandName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${SITE_INFO.logoSrc}`,
      },
    },
    image: `${SITE_URL}${image || SITE_INFO.ogImage}`,
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[], lang: Lang) {
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${localizedPath(item.path, lang)}`,
    })),
  };
}
