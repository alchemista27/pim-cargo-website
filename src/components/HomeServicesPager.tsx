'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SERVICES_LIST, localizeHref } from '@/data/site';
import { useSiteUI } from './LangProvider';

function getPerPage(width: number) {
  return width <= 560 ? 2 : width <= 900 ? 6 : 3;
}

export function HomeServicesPager() {
  const { lang } = useSiteUI();
  const isId = lang === 'id';
  const [perPage, setPerPage] = useState(3);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const sync = () => {
      const next = getPerPage(window.innerWidth);
      setPerPage((prev) => {
        if (prev === next) return prev;
        setCur((c) => Math.floor((c * prev) / next));
        return next;
      });
    };
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  const totalPages = Math.ceil(SERVICES_LIST.length / perPage);
  const safeCur = Math.min(cur, totalPages - 1);
  const start = safeCur * perPage;
  const end = start + perPage;

  return (
    <>
      <div className="sgrid">
        {SERVICES_LIST.map((service, i) => (
          <Link
            key={service.href}
            className="svc"
            href={localizeHref(service.href, lang)}
            style={i >= start && i < end ? undefined : { display: 'none' }}
          >
            <i>{service.num}</i>
            <h3>{isId ? service.titleId : service.title}</h3>
            <p>{isId ? service.descriptionId : service.description}</p>
            <em>→</em>
          </Link>
        ))}
      </div>
      {totalPages > 1 && (
        <nav className="spager" aria-label={isId ? 'Halaman layanan' : 'Services pages'}>
          {Array.from({ length: totalPages }, (_, pageIdx) => (
            <button
              key={pageIdx}
              type="button"
              className="spg"
              aria-label={isId ? `Halaman ${pageIdx + 1}` : `Page ${pageIdx + 1}`}
              aria-current={pageIdx === safeCur ? 'true' : undefined}
              onClick={() => setCur(pageIdx)}
            />
          ))}
        </nav>
      )}
    </>
  );
}
