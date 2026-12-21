'use client';

import Link from 'next/link';
import { SERVICES_LIST } from '@/data/site';
import { useSiteUI } from './LangProvider';

export function NavDrawer() {
  const { closeMenu } = useSiteUI();

  return (
    <>
      <nav className="menu" aria-label="Main menu">
        <Link href="/" onClick={closeMenu}>
          Home
        </Link>
        <Link href="/about" onClick={closeMenu}>
          About
        </Link>
        <div className="dd">
          <Link href="/services" onClick={closeMenu}>
            Services
          </Link>
          <div className="sub">
            {SERVICES_LIST.map((service) => (
              <Link key={service.href} href={service.href} onClick={closeMenu}>
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <Link href="/b2b-cargo" onClick={closeMenu}>
          B2B Cargo
        </Link>
        <Link href="/#faq" onClick={closeMenu}>
          FAQ
        </Link>
        <Link href="/news" onClick={closeMenu}>
          News
        </Link>
        <Link href="/contact" onClick={closeMenu}>
          Contact
        </Link>
        <Link href="/terms" onClick={closeMenu}>
          Terms &amp; Conditions
        </Link>
        <Link className="btn cta-b" href="/#quote" onClick={closeMenu}>
          Request a quote
        </Link>
      </nav>
      <div className="scrim" onClick={closeMenu} />
    </>
  );
}
