import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { NavDrawer } from '@/components/NavDrawer';
import { SiteFooter } from '@/components/SiteFooter';
import { BackToTop } from '@/components/BackToTop';
import { SITE_INFO } from '@/data/site';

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

export const metadata: Metadata = {
  title: SITE_INFO.defaultTitle,
  description:
    'PT Permata Indika Mandiri delivers overland freight with its own fleet, proactive journey updates, and one contact who looks after your cargo from pickup until it is received.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <LangProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <NavDrawer />
          <BackToTop />
        </LangProvider>
      </body>
    </html>
  );
}
