import Link from 'next/link';
import type { RouteLandingData } from '@/data/routes';
import { SITE_INFO, SERVICES_LIST, localizeHref, type Lang } from '@/data/site';
import { JsonLd } from './JsonLd';
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from '@/lib/schema';

export function RouteLandingContent({
  route,
  lang,
}: {
  route: RouteLandingData;
  lang: Lang;
}) {
  const isId = lang === 'id';
  const title = isId ? route.titleId : route.titleEn;
  const lead = isId ? route.leadId : route.leadEn;
  const summary = isId ? route.summaryId : route.summaryEn;
  const fleets = isId ? route.fleetsId : route.fleetsEn;
  const faqs = isId ? route.faqsId : route.faqsEn;
  const estTransit = isId ? route.estTransitId : route.estTransitEn;

  const crumbs = [
    { name: isId ? 'Beranda' : 'Home', path: '/' },
    { name: isId ? 'Layanan' : 'Services', path: '/services' },
    { name: `${route.origin} – ${route.destination}`, path: route.slug },
  ];

  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: title,
          description: lead,
          path: route.slug,
          lang,
          image: route.heroImg,
        })}
      />
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd data={buildBreadcrumbSchema(crumbs, lang)} />

      <section className="phero">
        <div className="wrap phero-in">
          <div>
            <p className="crumb">
              <Link href={localizeHref('/', lang)}>{isId ? 'Beranda' : 'Home'}</Link> /{' '}
              <Link href={localizeHref('/services', lang)}>{isId ? 'Layanan' : 'Services'}</Link> /{' '}
              {route.origin} – {route.destination}
            </p>
            <p className="eyebrow lt">
              {isId ? 'Rute Kargo Darat' : 'Overland Transportation Lane'} · {route.distanceKm}
            </p>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            <div className="row" style={{ marginTop: '28px' }}>
              <Link className="btn cta-b big" href={localizeHref('/#est', lang)}>
                {isId ? 'Hitung estimasi' : 'Calculate estimate'}
              </Link>
              <a
                className="btn ghost big"
                href={SITE_INFO.phoneHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isId ? 'Chat WhatsApp' : 'Chat on WhatsApp'}
              </a>
            </div>
          </div>
          <img
            src={route.heroImg}
            alt={isId ? route.heroAltId : route.heroAltEn}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      <section className="sec">
        <div className="wrap two">
          <div>
            <p className="eyebrow">{isId ? 'Gambaran rute' : 'Lane overview'}</p>
            <h2>
              {isId
                ? `Pengiriman rutin ${route.origin} ke ${route.destination}.`
                : `Regular freight from ${route.origin} to ${route.destination}.`}
            </h2>
            <p>{summary}</p>
            <dl className="facts">
              <div>
                <dt>{isId ? 'Asal – Tujuan' : 'Origin – Destination'}</dt>
                <dd>
                  {route.origin} → {route.destination}
                </dd>
              </div>
              <div>
                <dt>{isId ? 'Perkiraan jarak' : 'Approximate distance'}</dt>
                <dd>{route.distanceKm}</dd>
              </div>
              <div>
                <dt>{isId ? 'Estimasi waktu tempuh' : 'Estimated transit'}</dt>
                <dd>{estTransit}</dd>
              </div>
              <div>
                <dt>{isId ? 'Kontak dispatch' : 'Dispatch desk'}</dt>
                <dd>
                  <a href={SITE_INFO.phoneHref} target="_blank" rel="noopener noreferrer">
                    {SITE_INFO.phoneDisplay}
                  </a>{' '}
                  (24/7)
                </dd>
              </div>
            </dl>
          </div>
          <div className="spec">
            <h3>{isId ? 'Armada & opsi yang tersedia' : 'Available fleet & options'}</h3>
            <ul>
              {fleets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap two">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>
              {isId
                ? `Pertanyaan umum rute ${route.origin}–${route.destination}.`
                : `Common questions for ${route.origin}–${route.destination}.`}
            </h2>
            <a
              className="btn"
              href={SITE_INFO.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isId ? `Telepon ${SITE_INFO.phoneDisplay}` : `Call ${SITE_INFO.phoneDisplay}`}
            </a>
          </div>
          <div className="faq-w">
            {faqs.map((faq, idx) => (
              <details key={faq.question} open={idx === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">{isId ? 'Layanan terkait' : 'Related services'}</p>
          <h2>{isId ? 'Pilih armada sesuai kebutuhan muatan.' : 'Choose the fleet that fits your load.'}</h2>
          <div className="grid3">
            {SERVICES_LIST.slice(0, 3).map((s) => (
              <Link key={s.href} className="svc" href={localizeHref(s.href, lang)}>
                <i>{s.num}</i>
                <h3>{isId ? s.titleId : s.title}</h3>
                <p>{isId ? s.descriptionId : s.description}</p>
                <em>→</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-p">
        <div className="wrap">
          <h2>
            {isId
              ? `Siap kirim kargo dari ${route.origin} ke ${route.destination}?`
              : `Ready to ship from ${route.origin} to ${route.destination}?`}
          </h2>
          <Link className="btn ghost big" href={localizeHref('/#quote', lang)}>
            {isId ? 'Minta penawaran' : 'Request a quote'}
          </Link>
        </div>
      </section>
    </>
  );
}
