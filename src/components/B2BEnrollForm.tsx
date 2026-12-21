'use client';

import { useState, type FormEvent } from 'react';
import { waSend } from '@/lib/whatsapp';

const BUSINESS_TYPES = [
  'Manufacturer',
  'Retail',
  'Construction',
  'Mining',
  'Agriculture',
  'Distributor / logistics',
  'Other',
];

export function B2BEnrollForm() {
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
          <b>Thank you! Your request has been sent to our WhatsApp.</b>
        </p>
      </div>
    );
  }

  return (
    <form className="ct-form" id="daftar" onSubmit={onSubmit}>
      <h3>Open a business account with Us</h3>
      <p className="ct-note">
        Tell us about your company. Our corporate sales team will reply on WhatsApp to set up your
        account and rates.
      </p>
      <label>
        First Name
        <input name="first" required autoComplete="given-name" />
      </label>
      <label>
        Last Name
        <input name="last" required autoComplete="family-name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone (WhatsApp)
        <input name="phone" type="tel" required autoComplete="tel" placeholder="e.g. 0812 3456 7890" />
      </label>
      <label>
        Business Name
        <input name="biz" required autoComplete="organization" />
      </label>
      <label>
        Business Type
        <select name="type" required defaultValue={BUSINESS_TYPES[0]}>
          {BUSINESS_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Website (optional)
        <input name="web" type="url" placeholder="https://" />
      </label>
      <button type="submit" className="btn cta-b big" style={{ width: '100%' }}>
        Submit
      </button>
    </form>
  );
}
