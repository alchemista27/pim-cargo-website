import Link from 'next/link';
import { POPULAR_ROUTES } from '@/data/routes';
import { localizeHref, type Lang } from '@/data/site';

export function PopularRoutesSection({ lang }: { lang: Lang }) {
  const isId = lang === 'id';
  return (
    <section className="sec alt" id="routes">
      <div className="wrap">
        <p className="eyebrow">{isId ? 'Rute populer' : 'Popular routes'}</p>
        <h2>
          {isId
            ? 'Koridor kargo darat utama kami.'
            : 'Our main overland transportation corridors.'}
        </h2>
        <div className="grid4">
          {POPULAR_ROUTES.map((route) => (
            <Link
              key={route.slug}
              className="svc"
              href={localizeHref(route.slug, lang)}
            >
              <i>{route.distanceKm}</i>
              <h3>
                {route.origin} → {route.destination}
              </h3>
              <p>{isId ? route.estTransitId : route.estTransitEn}</p>
              <em>→</em>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
