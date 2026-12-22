import Link from 'next/link';
import { COMPANY_LINKS, SERVICES_LIST, SITE_INFO, localizeHref, type Lang } from '@/data/site';

export function SiteFooter({ lang = 'id' }: { lang?: Lang }) {
  const isId = lang === 'id';

  return (
    <footer id="footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Link className="logo" href={localizeHref('/', lang)}>
              <img
                className="brand"
                src={SITE_INFO.logoSrc}
                alt={SITE_INFO.brandName}
                width={799}
                height={293}
              />
            </Link>
            <p>{isId ? SITE_INFO.taglineId : SITE_INFO.tagline}</p>
          </div>
          <div>
            <h4>{isId ? 'Layanan' : 'Services'}</h4>
            {SERVICES_LIST.map((service) => (
              <Link key={service.href} href={localizeHref(service.href, lang)}>
                {isId ? service.titleId : service.title}
              </Link>
            ))}
          </div>
          <div>
            <h4>{isId ? 'Perusahaan' : 'Company'}</h4>
            {COMPANY_LINKS.map((item) => (
              <Link key={item.href} href={localizeHref(item.href, lang)}>
                {isId ? item.labelId : item.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>{isId ? 'Kontak' : 'Contact'}</h4>
            <a href={SITE_INFO.phoneHref} target="_blank" rel="noopener noreferrer">
              {SITE_INFO.phoneDisplay}
            </a>
            <a>Dispatch 24/7</a>
            <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
            <a>{SITE_INFO.address}</a>
          </div>
        </div>
        <p className="legal">
          {isId
            ? '© 2026 PT Permata Indika Mandiri. Hak cipta dilindungi.'
            : '© 2026 PT Permata Indika Mandiri.'}{' '}
          <Link href={localizeHref('/privacy', lang)}>{isId ? 'Privasi' : 'Privacy'}</Link>{' '}
          <Link href={localizeHref('/terms', lang)}>
            {isId ? 'Syarat & ketentuan' : 'Terms & conditions'}
          </Link>{' '}
          <Link href={localizeHref('/privacy#accessibility', lang)}>
            {isId ? 'Aksesibilitas' : 'Accessibility'}
          </Link>{' '}
          <a href="https://jauhariandev.my.id" target="_blank" rel="noopener noreferrer">
            Design by JauharianDev
          </a>
        </p>
      </div>
    </footer>
  );
}
