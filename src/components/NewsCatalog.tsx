'use client';

import { useState } from 'react';
import Link from 'next/link';
import { localizeHref } from '@/data/site';
import { useSiteUI } from './LangProvider';

export interface NewsArticleItem {
  href: string;
  cat: string;
  meta: string;
  title: string;
  excerpt: string;
  imgSrc: string;
  imgAlt: string;
  imgWidth?: number;
  imgHeight?: number;
  searchText: string;
  featured?: boolean;
}

const CATEGORIES: { key: string; id: string; en: string }[] = [
  { key: 'All', id: 'Semua', en: 'All' },
  { key: 'Dump Truck Rental', id: 'Sewa Dump Truck', en: 'Dump Truck Rental' },
  { key: 'Box Rental', id: 'Sewa Box', en: 'Box Rental' },
  { key: 'Refrigerated Rental', id: 'Sewa Refrigerated', en: 'Refrigerated Rental' },
  { key: 'Relocation Service', id: 'Layanan Relokasi', en: 'Relocation Service' },
  { key: 'Warehouse Service', id: 'Layanan Gudang', en: 'Warehouse Service' },
  { key: 'Lubricant Sales Agent', id: 'Agen Penjualan Pelumas', en: 'Lubricant Sales Agent' },
  { key: 'Cargo', id: 'Kargo', en: 'Cargo' },
  { key: 'Project Cargo', id: 'Project Cargo', en: 'Project Cargo' },
  { key: 'Special Handling Cargo', id: 'Special Handling Cargo', en: 'Special Handling Cargo' },
];

export function NewsCatalog({ items }: { items: NewsArticleItem[] }) {
  const { lang } = useSiteUI();
  const isId = lang === 'id';
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const visible = items.filter((item) => {
    const matchCat = cat === 'All' || item.cat === cat;
    const matchQ =
      !q ||
      item.searchText.includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <>
      <div className="filters">
        <div className="chips" role="tablist" aria-label={isId ? 'Filter topik' : 'Filter by topic'}>
          {CATEGORIES.map((category) => (
            <button
              key={category.key}
              type="button"
              className={`chip${cat === category.key ? ' on' : ''}`}
              data-cat={category.key}
              onClick={() => setCat(category.key)}
            >
              {isId ? category.id : category.en}
            </button>
          ))}
        </div>
        <input
          className="search"
          id="q"
          type="search"
          placeholder={isId ? 'Cari artikel' : 'Search articles'}
          aria-label={isId ? 'Cari artikel' : 'Search articles'}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="bgrid">
        {items.map((item) => {
          const isVisible =
            (cat === 'All' || item.cat === cat) &&
            (!q ||
              item.searchText.includes(q) ||
              item.title.toLowerCase().includes(q) ||
              item.excerpt.toLowerCase().includes(q));
          return (
            <Link
              key={item.href}
              className={`scard item${item.featured ? ' feat' : ''}`}
              href={localizeHref(item.href, lang)}
              data-cat={item.cat}
              data-text={item.searchText}
              style={isVisible ? undefined : { display: 'none' }}
            >
              <img
                src={item.imgSrc}
                alt={item.imgAlt}
                width={item.imgWidth}
                height={item.imgHeight}
                loading="lazy"
                decoding="async"
              />
              <div className="b">
                <i>{item.meta}</i>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <span>{isId ? 'Baca artikel →' : 'Read article →'}</span>
              </div>
            </Link>
          );
        })}
      </div>
      <p className="note-d" id="empty" hidden={visible.length > 0}>
        {isId ? 'Tidak ada artikel yang cocok dengan pencarian Anda.' : 'No articles match your search.'}
      </p>
    </>
  );
}
