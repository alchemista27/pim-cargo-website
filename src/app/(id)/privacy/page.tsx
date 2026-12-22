import type { Metadata } from 'next';
import { PrivacyPageContent } from '@/components/PrivacyPageContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: '/privacy',
  title: "Kebijakan Privasi & Aksesibilitas | PIM Cargo",
  description: "Kebijakan privasi dan komitmen aksesibilitas PT Permata Indika Mandiri (PIM Cargo) terkait komunikasi WhatsApp, email, dan penggunaan situs.",
  lang: 'id',
});

export default function PrivacyPageId() {
  return <PrivacyPageContent lang="id" />;
}
