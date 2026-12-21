'use client';

import { useState, type FormEvent } from 'react';
import { waSend } from '@/lib/whatsapp';

export function QuoteForm() {
  const [item, setItem] = useState('');
  const [dest, setDest] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    waSend(['Permintaan penawaran', `Barang: ${item}`, `Tujuan: ${dest}`, `Tanggal kirim: ${date}`]);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <form>
        <p>
          <b>Thank you! (Demo form — no data was sent.)</b>
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <input
        placeholder="What are you sending?"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        required
      />
      <input
        placeholder="Destination"
        value={dest}
        onChange={(e) => setDest(e.target.value)}
        required
      />
      <input
        type="date"
        aria-label="Shipping date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <button type="submit" className="btn cta-b big">
        Request a quote
      </button>
    </form>
  );
}
