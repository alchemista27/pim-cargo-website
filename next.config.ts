import type { NextConfig } from 'next';

const HTML_REDIRECTS = [
  'about',
  'services',
  'dump-truck-rental',
  'box-rental',
  'refrigerated-rental',
  'relocation-service',
  'warehouse-service',
  'lubricant-sales-agent',
  'cargo',
  'project-cargo',
  'special-handling-cargo',
  'b2b-cargo',
  'news',
  'article-box-rental',
  'article-cargo-tracking',
  'article-cdd-vs-cdl',
  'article-fcl-vs-lcl',
  'article-lubricant',
  'article-office-relocation',
  'article-project-cargo',
  'article-refrigerated-rental',
  'article-special-handling',
  'article-warehouse-storage',
  'contact',
  'terms',
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...HTML_REDIRECTS.map((slug) => ({
        source: `/${slug}.html`,
        destination: `/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
