'use client';

import { useState, type FormEvent } from 'react';
import { waSend } from '@/lib/whatsapp';
import { useSiteUI } from './LangProvider';

export function QuoteForm() {
  const { lang } = useSiteUI();
  const isId = lang === 'id';
  const [item, setItem] = useState('');
  const [dest, setDest] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    waSend([
      'Permintaan penawaran',
      `Barang: ${item}`,
      `Tujuan: ${dest}`,
      `Tanggal kirim: ${date}`,
    ]);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <form>
        <p>
          <b>
            {isId
              ? 'Terima kasih! Permintaan penawaran Anda dibuka di WhatsApp kami.'
              : 'Thank you! Your quote request has been opened in WhatsApp.'}
          </b>
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <input
        placeholder={isId ? 'Apa yang akan Anda kirim?' : 'What are you sending?'}
        value={item}
        onChange={(e) => setItem(e.target.value)}
        required
      />
      <input
        placeholder={isId ? 'Tujuan' : 'Destination'}
        value={dest}
        onChange={(e) => setDest(e.target.value)}
        required
      />
      <input
        type="date"
        aria-label={isId ? 'Tanggal kirim' : 'Shipping date'}
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <button type="submit" className="btn cta-b big">
        {isId ? 'Minta penawaran' : 'Request a quote'}
      </button>
    </form>
  );
}
