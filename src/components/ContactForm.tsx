'use client';

import { useState, type FormEvent } from 'react';
import { SERVICES_LIST } from '@/data/site';
import { waSend } from '@/lib/whatsapp';

export function ContactForm() {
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
          <b>Thank you! Your message has been sent to our WhatsApp.</b>
        </p>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={onSubmit}>
      <h3>Send us a message</h3>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Company
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        WhatsApp number
        <input name="phone" type="tel" required autoComplete="tel" placeholder="e.g. 0812 3456 7890" />
      </label>
      <label>
        Needed services
        <select name="svc" defaultValue={SERVICES_LIST[0].title}>
          {SERVICES_LIST.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
          <option>Other</option>
        </select>
      </label>
      <label>
        Message
        <textarea
          name="msg"
          rows={4}
          required
          placeholder="Origin, destination, cargo and pickup date"
        />
      </label>
      <button type="submit" className="btn cta-b big" style={{ width: '100%' }}>
        Send via WhatsApp
      </button>
    </form>
  );
}
