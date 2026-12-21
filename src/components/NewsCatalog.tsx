'use client';

import { useState } from 'react';
import Link from 'next/link';

export interface NewsArticleItem {
  href: string;
  cat: string;
  meta: string;
  title: string;
  excerpt: string;
  imgSrc: string;
  imgAlt: string;
  searchText: string;
  featured?: boolean;
}

const CATEGORIES = [
  'All',
  'Dump Truck Rental',
  'Box Rental',
  'Refrigerated Rental',
  'Relocation Service',
  'Warehouse Service',
  'Lubricant Sales Agent',
  'Cargo',
  'Project Cargo',
  'Special Handling Cargo',
];

export function NewsCatalog({ items }: { items: NewsArticleItem[] }) {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const visible = items.filter((item) => {
    const matchCat = cat === 'All' || item.cat === cat;
    const matchQ = !q || item.searchText.includes(q);
    return matchCat && matchQ;
  });

  return (
    <>
      <div className="filters">
        <div className="chips" role="tablist" aria-label="Filter by topic">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`chip${cat === category ? ' on' : ''}`}
              data-cat={category}
              onClick={() => setCat(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <input
          className="search"
          id="q"
          type="search"
          placeholder="Search articles"
          aria-label="Search articles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="bgrid">
        {items.map((item) => {
          const isVisible =
            (cat === 'All' || item.cat === cat) && (!q || item.searchText.includes(q));
          return (
            <Link
              key={item.href}
              className={`scard item${item.featured ? ' feat' : ''}`}
              href={item.href}
              data-cat={item.cat}
              data-text={item.searchText}
              style={isVisible ? undefined : { display: 'none' }}
            >
              <img src={item.imgSrc} alt={item.imgAlt} />
              <div className="b">
                <i>{item.meta}</i>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <span>Read article →</span>
              </div>
            </Link>
          );
        })}
      </div>
      <p className="note-d" id="empty" hidden={visible.length > 0}>
        No articles match your search.
      </p>
    </>
  );
}
