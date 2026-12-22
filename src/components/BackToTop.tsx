'use client';

import { useEffect, useState } from 'react';
import { useSiteUI } from './LangProvider';

export function BackToTop() {
  const { lang } = useSiteUI();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      className={`totop${show ? ' show' : ''}`}
      href="#top"
      aria-label={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </a>
  );
}
