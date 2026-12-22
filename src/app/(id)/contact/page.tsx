import Link from 'next/link';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/contact",
  title: "Bicara dengan tim yang mengurus muatan Anda. | PIM Cargo",
  description: "Beri tahu kami apa yang akan dipindahkan dan ke mana. Kami balas lewat WhatsApp pada jam kerja, dan meja dispatch kami beroperasi 24/7 untuk pengiriman yang sudah di jalan.",
  lang: 'id',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

export default function ContactIdPage() {
  return (
    <>
      
      <section className="ct-hero">
   <div className="wrap">
    <p className="eyebrow lt">Kontak</p>
    <h1>Bicara dengan tim yang mengurus muatan Anda.</h1>
    <p className="lead">Beri tahu kami apa yang akan dipindahkan dan ke mana. Kami balas lewat WhatsApp pada jam kerja, dan meja dispatch kami beroperasi 24/7 untuk pengiriman yang sudah di jalan.</p>
    <div className="row">
     <a className="btn cta-b big" href="https://wa.me/6281111927989" target="_blank" rel="noopener">Chat via WhatsApp</a> <a className="btn ghost big" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap ct-grid">
    <div className="ct-info">
     <p className="eyebrow">Hubungi kami</p>
     <h2>Penawaran, pemesanan dan pembaruan pengiriman.</h2>
     <dl className="ct-list">
      <div>
       <dt>WhatsApp & telepon</dt>
       <dd>
        <a href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">0811-1192-7989</a>
       </dd>
      </div>
      <div>
       <dt>Email</dt>
       <dd>
        <a href="mailto:CS@permataindika.com">CS@permataindika.com</a>
       </dd>
      </div>
      <div>
       <dt>Dispatch</dt>
       <dd>24/7 untuk pengiriman di jalan</dd>
      </div>
      <div>
       <dt>Kantor</dt>
       <dd>Green Lake View Apartemen C1170, Jl. Dewi Sartika H. Sueb No. 28, RT 003/RW 001, Cipayung, Ciputat, Kota Tangerang Selatan, Banten</dd>
      </div>
     </dl>
     <p className="ct-note">Ingin jawaban cepat? Gunakan estimasi cepat di <Link href="/#est">halaman beranda</Link>.</p>
    </div>
    <ContactForm />
   </div>
  </section>
    </>
  );
}
