'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SERVICES_LIST, localizeHref } from '@/data/site';
import { useSiteUI } from './LangProvider';

export function NavDrawer() {
  const { lang, menuOpen, closeMenu } = useSiteUI();
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) setServicesOpen(false);
  }, [menuOpen]);
  const isId = lang === 'id';

  return (
    <>
      <nav className="menu" aria-label={isId ? 'Menu utama' : 'Main menu'}>
        <Link href={localizeHref('/', lang)} onClick={closeMenu}>
          {isId ? 'Beranda' : 'Home'}
        </Link>
        <Link href={localizeHref('/about', lang)} onClick={closeMenu}>
          {isId ? 'Tentang' : 'About'}
        </Link>
        <div className="dd">
          <button
            type="button"
            className="services-toggle"
            aria-expanded={servicesOpen}
            aria-controls="services-submenu"
            onClick={() => setServicesOpen((open) => !open)}
          >
            {isId ? 'Layanan' : 'Services'}
            <span className="services-chevron" aria-hidden="true" />
          </button>
          <div className="sub" id="services-submenu" hidden={!servicesOpen}>
            <Link href={localizeHref('/services', lang)} onClick={closeMenu}>
              {isId ? 'Semua layanan' : 'All services'}
            </Link>
            {SERVICES_LIST.map((service) => (
              <Link
                key={service.href}
                href={localizeHref(service.href, lang)}
                onClick={closeMenu}
              >
                {isId ? service.titleId : service.title}
              </Link>
            ))}
          </div>
        </div>
        <Link href={localizeHref('/b2b-cargo', lang)} onClick={closeMenu}>
          B2B Cargo
        </Link>
        <Link href={localizeHref('/#faq', lang)} onClick={closeMenu}>
          FAQ
        </Link>
        <Link href={localizeHref('/news', lang)} onClick={closeMenu}>
          {isId ? 'Berita' : 'News'}
        </Link>
        <Link href={localizeHref('/contact', lang)} onClick={closeMenu}>
          {isId ? 'Kontak' : 'Contact'}
        </Link>
        <Link href={localizeHref('/terms', lang)} onClick={closeMenu}>
          {isId ? 'Syarat & Ketentuan' : 'Terms & Conditions'}
        </Link>
        <Link className="btn cta-b" href={localizeHref('/#quote', lang)} onClick={closeMenu}>
          {isId ? 'Minta penawaran' : 'Request a quote'}
        </Link>
      </nav>
      <div className="scrim" onClick={closeMenu} />
    </>
  );
}
