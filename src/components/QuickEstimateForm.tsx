'use client';

import { useState, type FormEvent } from 'react';
import { SERVICES_LIST } from '@/data/site';
import { waSend } from '@/lib/whatsapp';

export function QuickEstimateForm() {
  const [from, setFrom] = useState('Jakarta');
  const [to, setTo] = useState('Surabaya');
  const [weight, setWeight] = useState('1000');
  const [svc, setSvc] = useState(SERVICES_LIST[0].title);
  const [out, setOut] = useState('');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const a = from.trim();
    const b = to.trim();
    if (!a || !b || !weight) {
      setOut('Please fill in origin, destination and weight.');
      return;
    }
    setOut('Permintaan estimasi dikirim ke WhatsApp kami. Tim kami akan segera mengonfirmasi harganya.');
    waSend(['Permintaan estimasi harga', `Dari: ${a}`, `Tujuan: ${b}`, `Berat: ${weight} kg`, `Layanan: ${svc}`]);
  };

  return (
    <form className="est" id="est" onSubmit={onSubmit}>
      <h3>Quick estimate</h3>
      <label>
        From
        <input
          name="from"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          autoComplete="off"
          required
          placeholder="Type a city, e.g. Sur"
        />
      </label>
      <label>
        To
        <input
          name="to"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          autoComplete="off"
          required
          placeholder="Type a city, e.g. Ban"
        />
      </label>
      <label>
        Cargo weight (kg)
        <input
          name="weight"
          type="number"
          min={1}
          step={1}
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />
      </label>
      <label>
        Services needed
        <select name="svc" value={svc} onChange={(e) => setSvc(e.target.value)}>
          {SERVICES_LIST.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn cta-b big" style={{ width: '100%' }}>
        Calculate estimate
      </button>
      <p className="out">{out}</p>
    </form>
  );
}
