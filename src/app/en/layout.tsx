import type { Metadata } from 'next';
import '../globals.css';
import { SiteShell } from '@/components/SiteShell';
import { SITE_INFO, SITE_URL } from '@/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_INFO.defaultTitle,
  description: SITE_INFO.defaultDescription,
  robots: { index: true, follow: true },
};

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
