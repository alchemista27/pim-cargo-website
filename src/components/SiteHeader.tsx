'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_INFO, localizeHref } from '@/data/site';
import { useSiteUI } from './LangProvider';

function toAlternateHref(pathname: string, targetLang: 'id' | 'en'): string {
  const clean = pathname || '/';
  if (targetLang === 'en') {
    if (clean === '/en' || clean.startsWith('/en/')) return clean;
    return clean === '/' ? '/en' : `/en${clean}`;
  }
  // targetLang === 'id'
  if (clean === '/en') return '/';
  if (clean.startsWith('/en/')) return clean.slice(3) || '/';
  return clean;
}

export function SiteHeader() {
  const { lang, menuOpen, toggleMenu } = useSiteUI();
  const pathname = usePathname();
  const idHref = toAlternateHref(pathname, 'id');
  const enHref = toAlternateHref(pathname, 'en');

  return (
    <header className="nav" id="top">
      <div className="wrap nav-in">
        <Link className="logo" href={localizeHref('/', lang)}>
          <img
            className="brand"
            src={SITE_INFO.logoSrc}
            alt={SITE_INFO.brandName}
            width={799}
            height={293}
          />
        </Link>
        <div className="navr">
          <nav className="lang" aria-label="Ganti bahasa / Change language">
            <Link
              href={enHref}
              data-l="en"
              hrefLang="en"
              className={lang === 'en' ? 'on' : undefined}
              aria-current={lang === 'en' ? 'page' : undefined}
            >
              EN
            </Link>
            <Link
              href={idHref}
              data-l="id"
              hrefLang="id-ID"
              className={lang === 'id' ? 'on' : undefined}
              aria-current={lang === 'id' ? 'page' : undefined}
            >
              ID
            </Link>
          </nav>
          <button
            type="button"
            className="burger"
            aria-label={lang === 'id' ? 'Buka menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
