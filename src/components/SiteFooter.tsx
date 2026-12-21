import Link from 'next/link';
import { COMPANY_LINKS, SERVICES_LIST, SITE_INFO } from '@/data/site';

export function SiteFooter() {
  return (
    <footer id="footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Link className="logo" href="/">
              <img className="brand" src={SITE_INFO.logoSrc} alt={SITE_INFO.brandName} />
            </Link>
            <p>{SITE_INFO.tagline}</p>
          </div>
          <div>
            <h4>Services</h4>
            {SERVICES_LIST.map((service) => (
              <Link key={service.href} href={service.href}>
                {service.title}
              </Link>
            ))}
          </div>
          <div>
            <h4>Company</h4>
            {COMPANY_LINKS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
            <a>Dispatch 24/7</a>
            <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
            <a>{SITE_INFO.address}</a>
          </div>
        </div>
        <p className="legal">
          © 2026 PT Permata Indika Mandiri. <a href="#footer">Privacy</a>{' '}
          <Link href="/terms">Terms &amp; conditions</Link> <a href="#footer">Accessibility</a>{' '}
          <a href="https://jauhariandev.my.id" target="_blank" rel="noopener noreferrer">
            Design by JauharianDev
          </a>
        </p>
      </div>
    </footer>
  );
}
