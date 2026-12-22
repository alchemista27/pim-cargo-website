import type { Metadata } from 'next';
import { PrivacyPageContent } from '@/components/PrivacyPageContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: '/privacy',
  title: "Privacy Policy & Accessibility | PIM Cargo",
  description: "Privacy policy and accessibility statement of PT Permata Indika Mandiri (PIM Cargo) regarding WhatsApp, email, and website usage.",
  lang: 'en',
});

export default function PrivacyPageEn() {
  return <PrivacyPageContent lang="en" />;
}
