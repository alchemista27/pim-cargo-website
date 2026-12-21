'use client';

import Link from 'next/link';
import { SITE_INFO } from '@/data/site';
import { useSiteUI } from './LangProvider';

export function SiteHeader() {
  const { lang, toggleLang, menuOpen, toggleMenu } = useSiteUI();

  return (
    <header className="nav" id="top">
      <div className="wrap nav-in">
        <Link className="logo" href="/">
          <img className="brand" src={SITE_INFO.logoSrc} alt={SITE_INFO.brandName} />
        </Link>
        <div className="navr">
          <button
            type="button"
            className="lang"
            aria-label="Ganti bahasa / Change language"
            onClick={toggleLang}
          >
            <span data-l="en" className={lang === 'en' ? 'on' : undefined}>
              EN
            </span>
            <span data-l="id" className={lang === 'id' ? 'on' : undefined}>
              ID
            </span>
          </button>
          <button
            type="button"
            className="burger"
            aria-label="Open menu"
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
