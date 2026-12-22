import type { Metadata } from 'next';
import { POPULAR_ROUTES } from '@/data/routes';
import { RouteLandingContent } from '@/components/RouteLandingContent';
import { buildPageMetadata } from '@/lib/seo';

const ROUTE = POPULAR_ROUTES[2];

export const metadata: Metadata = buildPageMetadata({
  path: ROUTE.slug,
  title: `${ROUTE.titleId} | PIM Cargo`,
  description: ROUTE.leadId,
  lang: 'id',
  image: ROUTE.heroImg,
});

export default function KargoJakartaSemarangIdPage() {
  return <RouteLandingContent route={ROUTE} lang="id" />;
}
