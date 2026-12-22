import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/lubricant-sales-agent",
  title: "Agen penjualan pelumas untuk armada. | PIM Cargo",
  description: "Kami bertindak sebagai agen penjualan Anda untuk pelumas mesin, hidrolik dan gardan, dipasok dalam drum dan curah untuk armada dump truck.",
  lang: 'id',
  image: "/images/pelumas-dump-truck-pim.webp",
  type: "website",
});

export default function LubricantSalesAgentIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/lubricant-sales-agent"},{"name":"a>","path":"/lubricant-sales-agent"},{"name":"Services<","path":"/lubricant-sales-agent"},{"name":"a>","path":"/lubricant-sales-agent"},{"name":"Agen Penjualan Pelumas","path":"/lubricant-sales-agent"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Bisakah beli dalam jumlah besar?","answer":"Ya. Kami pasok per drum dan curah untuk armada."},{"question":"Bisakah diatur pengiriman rutin?","answer":"Ya. Pemesanan ulang terjadwal menjaga pasokan armada Anda."},{"question":"Bisakah Anda sarankan oli yang tepat?","answer":"Ya. Beri tahu kami model truk Anda dan kami akan merekomendasikan."}])} />
      <JsonLd data={buildServiceSchema({ name: "Agen penjualan pelumas untuk armada.", description: "Kami bertindak sebagai agen penjualan Anda untuk pelumas mesin, hidrolik dan gardan, dipasok dalam drum dan curah untuk armada dump truck.", path: "/lubricant-sales-agent", lang: 'id', image: "/images/pelumas-dump-truck-pim.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Agen Penjualan Pelumas</p>
     <p className="eyebrow lt">Layanan 06 · Agen Penjualan Pelumas</p>
     <h1>Agen penjualan pelumas untuk armada.</h1>
     <p className="lead">Kami bertindak sebagai agen penjualan Anda untuk pelumas mesin, hidrolik dan gardan, dipasok dalam drum dan curah untuk armada dump truck.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/pelumas-dump-truck-pim.webp" alt="Agen penjualan pelumas untuk armada." width={667} height={1000} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Oli yang tepat untuk setiap bagian truk.</h2>
     <p className="lead">Sebagai agen penjualan pelumas, kami merekomendasikan produk untuk armada Anda, memasoknya per drum dan curah, dan mengatur pemesanan ulang terjadwal agar pasokan tidak pernah kurang.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Oli mesin untuk mesin dump truck diesel</li>
      <li>Oli hidrolik untuk sistem tipper</li>
      <li>Cairan gardan dan transmisi</li>
      <li>Gemuk untuk sasis dan titik putar</li>
      <li>Pasokan drum dan curah</li>
      <li>Pemesanan ulang terjadwal untuk armada</li>
     </ul>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Mengapa ini berhasil</p>
    <h2>Dirancang sesuai cara bisnis Anda berjalan.</h2>
    <div className="vals">
     <div>
      <h4>Oli mesin</h4>
      <p>Untuk mesin dump truck diesel.</p>
     </div>
     <div>
      <h4>Oli hidrolik</h4>
      <p>Untuk sistem tipper dan hoist.</p>
     </div>
     <div>
      <h4>Oli gardan dan transmisi</h4>
      <p>Cairan untuk melindungi penggerak.</p>
     </div>
     <div>
      <h4>Gemuk</h4>
      <p>Untuk sasis dan titik putar.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/pasokan-pelumas-industri.webp" alt="Agen Penjualan Pelumas" className="banner" width={1200} height={800} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Beri tahu kami armada Anda</h4>
      <p>Jenis truk dan oli yang sedang dipakai.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Dapatkan rekomendasi</h4>
      <p>Kami sarankan produk untuk armada Anda.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Konfirmasi pesanan</h4>
      <p>Jumlah, harga dan pengiriman disepakati.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Pemesanan ulang terjadwal</h4>
      <p>Pasokan sesuai jadwal tetap.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang agen penjualan pelumas.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Bisakah beli dalam jumlah besar?</summary>
      <p>Ya. Kami pasok per drum dan curah untuk armada.</p>
     </details>
     <details>
      <summary>Bisakah diatur pengiriman rutin?</summary>
      <p>Ya. Pemesanan ulang terjadwal menjaga pasokan armada Anda.</p>
     </details>
     <details>
      <summary>Bisakah Anda sarankan oli yang tepat?</summary>
      <p>Ya. Beri tahu kami model truk Anda dan kami akan merekomendasikan.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/cargo"><i>07</i> 
      <h3>Kargo</h3> 
      <p>Kargo darat dengan armada sendiri, dispatch yang terus memberi kabar dari penjemputan sampai pengiriman.</p> 
      <em>→</em></Link><Link className="svc" href="/project-cargo"><i>08</i> 
      <h3>Project Cargo</h3> 
      <p>Muatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan langkah demi langkah.</p> 
      <em>→</em></Link><Link className="svc" href="/special-handling-cargo"><i>09</i> 
      <h3>Special Handling Cargo</h3> 
      <p>Pengangkutan aman untuk emas, kendaraan roda dua dan roda empat, dengan penanganan hati-hati dari penjemputan sampai pengiriman.</p> 
      <em>→</em></Link>
    </div>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <h2>Butuh penawaran untuk pindahan berikutnya?</h2>
    <Link className="btn ghost big" href="/#quote">Minta penawaran</Link>
   </div>
  </section>
    </>
  );
}
