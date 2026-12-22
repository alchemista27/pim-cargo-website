import type { ReactNode } from 'react';
import { Inter, Poppins } from 'next/font/google';
import { LangProvider } from './LangProvider';
import { SiteHeader } from './SiteHeader';
import { NavDrawer } from './NavDrawer';
import { SiteFooter } from './SiteFooter';
import { BackToTop } from './BackToTop';
import { JsonLd } from './JsonLd';
import { buildOrganizationSchema } from '@/lib/schema';
import type { Lang } from '@/data/site';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

export function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-land-freight-indonesia.webp"
          type="image/webp"
        />
      </head>
      <body>
        <JsonLd data={buildOrganizationSchema()} />
        <LangProvider lang={lang}>
          <SiteHeader />
          {children}
          <SiteFooter lang={lang} />
          <NavDrawer />
          <BackToTop />
        </LangProvider>
      </body>
    </html>
  );
}
