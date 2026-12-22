'use client';

import { useState, type FormEvent } from 'react';
import { waSend } from '@/lib/whatsapp';
import { useSiteUI } from './LangProvider';

const BUSINESS_TYPES = [
  { en: 'Manufacturer', id: 'Manufaktur' },
  { en: 'Retail', id: 'Ritel' },
  { en: 'Construction', id: 'Konstruksi' },
  { en: 'Mining', id: 'Pertambangan' },
  { en: 'Agriculture', id: 'Pertanian' },
  { en: 'Distributor / logistics', id: 'Distributor / logistik' },
  { en: 'Other', id: 'Lainnya' },
];

export function B2BEnrollForm() {
  const { lang } = useSiteUI();
  const isId = lang === 'id';
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    waSend([
      'Enroll business (B2B cargo)',
      `First name: ${String(data.get('first') || '')}`,
      `Last name: ${String(data.get('last') || '')}`,
      `Email: ${String(data.get('email') || '')}`,
      `Phone: ${String(data.get('phone') || '')}`,
      `Business name: ${String(data.get('biz') || '')}`,
      `Business type: ${String(data.get('type') || '')}`,
      `Website: ${String(data.get('web') || '') || '-'}`,
    ]);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="ct-form" id="daftar">
        <p>
          <b>
            {isId
              ? 'Terima kasih! Permintaan Anda telah dikirim ke WhatsApp kami.'
              : 'Thank you! Your request has been sent to our WhatsApp.'}
          </b>
        </p>
      </div>
    );
  }

  return (
    <form className="ct-form" id="daftar" onSubmit={onSubmit}>
      <h3>{isId ? 'Buka akun bisnis bersama kami' : 'Open a business account with Us'}</h3>
      <p className="ct-note">
        {isId
          ? 'Ceritakan tentang perusahaan Anda. Tim penjualan korporat kami akan membalas di WhatsApp untuk mengatur akun dan tarif.'
          : 'Tell us about your company. Our corporate sales team will reply on WhatsApp to set up your account and rates.'}
      </p>
      <label>
        {isId ? 'Nama depan' : 'First Name'}
        <input name="first" required autoComplete="given-name" />
      </label>
      <label>
        {isId ? 'Nama belakang' : 'Last Name'}
        <input name="last" required autoComplete="family-name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        {isId ? 'Telepon (WhatsApp)' : 'Phone (WhatsApp)'}
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder={isId ? 'contoh: 0812 3456 7890' : 'e.g. 0812 3456 7890'}
        />
      </label>
      <label>
        {isId ? 'Nama bisnis' : 'Business Name'}
        <input name="biz" required autoComplete="organization" />
      </label>
      <label>
        {isId ? 'Jenis bisnis' : 'Business Type'}
        <select name="type" required defaultValue={BUSINESS_TYPES[0].en}>
          {BUSINESS_TYPES.map((t) => (
            <option key={t.en} value={t.en}>
              {isId ? t.id : t.en}
            </option>
          ))}
        </select>
      </label>
      <label>
        {isId ? 'Situs web (opsional)' : 'Website (optional)'}
        <input name="web" type="url" placeholder="https://" />
      </label>
      <button type="submit" className="btn cta-b big" style={{ width: '100%' }}>
        {isId ? 'Kirim' : 'Submit'}
      </button>
    </form>
  );
}
