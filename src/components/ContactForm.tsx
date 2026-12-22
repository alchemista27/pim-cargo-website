'use client';

import { useState, type FormEvent } from 'react';
import { SERVICES_LIST } from '@/data/site';
import { waSend } from '@/lib/whatsapp';
import { useSiteUI } from './LangProvider';

export function ContactForm() {
  const { lang } = useSiteUI();
  const isId = lang === 'id';
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    waSend([
      'Contact enquiry',
      `Name: ${String(data.get('name') || '')}`,
      `Company: ${String(data.get('company') || '')}`,
      `WhatsApp: ${String(data.get('phone') || '')}`,
      `Service: ${String(data.get('svc') || '')}`,
      `Message: ${String(data.get('msg') || '')}`,
    ]);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="ct-form">
        <p>
          <b>
            {isId
              ? 'Terima kasih! Pesan Anda telah dikirim ke WhatsApp kami.'
              : 'Thank you! Your message has been sent to our WhatsApp.'}
          </b>
        </p>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={onSubmit}>
      <h3>{isId ? 'Kirim pesan kepada kami' : 'Send us a message'}</h3>
      <label>
        {isId ? 'Nama' : 'Name'}
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        {isId ? 'Perusahaan' : 'Company'}
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        {isId ? 'Nomor WhatsApp' : 'WhatsApp number'}
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder={isId ? 'contoh: 0812 3456 7890' : 'e.g. 0812 3456 7890'}
        />
      </label>
      <label>
        {isId ? 'Layanan yang dibutuhkan' : 'Needed services'}
        <select name="svc" defaultValue={SERVICES_LIST[0].title}>
          {SERVICES_LIST.map((service) => (
            <option key={service.title} value={service.title}>
              {isId ? service.titleId : service.title}
            </option>
          ))}
          <option value="Other">{isId ? 'Lainnya' : 'Other'}</option>
        </select>
      </label>
      <label>
        {isId ? 'Pesan' : 'Message'}
        <textarea
          name="msg"
          rows={4}
          required
          placeholder={
            isId
              ? 'Asal, tujuan, muatan dan tanggal jemput'
              : 'Origin, destination, cargo and pickup date'
          }
        />
      </label>
      <button type="submit" className="btn cta-b big" style={{ width: '100%' }}>
        {isId ? 'Kirim lewat WhatsApp' : 'Send via WhatsApp'}
      </button>
    </form>
  );
}
