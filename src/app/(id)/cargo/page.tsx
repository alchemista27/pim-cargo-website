import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/cargo",
  title: "Logistik kargo darat di seluruh Indonesia. | PIM Cargo",
  description: "Pengiriman truk penuh dan parsial dengan armada sendiri, dengan pembaruan di setiap tahap sampai barang Anda diterima.",
  lang: 'id',
  image: "/images/kargo-darat-armada-pim.webp",
  type: "website",
});

export default function CargoIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/cargo"},{"name":"a>","path":"/cargo"},{"name":"Services<","path":"/cargo"},{"name":"a>","path":"/cargo"},{"name":"Kargo","path":"/cargo"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Apa yang perlu saya siapkan untuk memesan pengiriman kargo?","answer":"Asal, tujuan, jenis barang, berat dan tanggal jemput. Tarif final dikonfirmasi setelah tim kami meninjau muatan."},{"question":"Bisakah saya mengirim muatan kecil?","answer":"Ya. Layanan parsial dan LTL kami menagih sesuai ruang yang dipakai muatan Anda."},{"question":"Bagaimana saya tahu jika pengiriman terlambat?","answer":"Kami kabari lebih dulu, lengkap dengan alasan dan ETA baru."}])} />
      <JsonLd data={buildServiceSchema({ name: "Logistik kargo darat di seluruh Indonesia.", description: "Pengiriman truk penuh dan parsial dengan armada sendiri, dengan pembaruan di setiap tahap sampai barang Anda diterima.", path: "/cargo", lang: 'id', image: "/images/kargo-darat-armada-pim.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Kargo</p>
     <p className="eyebrow lt">Layanan 07 · Kargo</p>
     <h1>Logistik kargo darat di seluruh Indonesia.</h1>
     <p className="lead">Pengiriman truk penuh dan parsial dengan armada sendiri, dengan pembaruan di setiap tahap sampai barang Anda diterima.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/kargo-darat-armada-pim.webp" alt="Truk barang di jalan tol Indonesia" width={800} height={533} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Kargo yang tepat waktu dan tetap terlihat sepanjang jalan.</h2>
     <p className="lead">Beri tahu kami apa yang dipindahkan, dari mana dan kapan. Kami merencanakan rute, menugaskan truk yang tepat, dan menjaga satu koordinator untuk pengiriman Anda dari penjemputan sampai bukti pengiriman.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Pengiriman truk penuh (FTL)</li>
      <li>Muatan parsial dan LTL, dibayar sesuai ruang yang dipakai</li>
      <li>Rute khusus dengan jadwal tetap</li>
      <li>Penjemputan diverifikasi dengan PIN pengiriman</li>
      <li>Status langsung dan pembaruan ETA</li>
      <li>Bukti pengiriman bertanda tangan</li>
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
      <h4>Armada sendiri</h4>
      <p>Truk yang kami jalankan dan rawat sendiri.</p>
     </div>
     <div>
      <h4>Dispatch pusat</h4>
      <p>Satu tim memantau setiap rute.</p>
     </div>
     <div>
      <h4>Status real-time</h4>
      <p>Pembaruan sebelum Anda perlu bertanya.</p>
     </div>
     <div>
      <h4>Bukti pengiriman</h4>
      <p>Tanda terima bertanda tangan untuk setiap pengiriman.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/pengiriman-logistik-indonesia.webp" alt="Truk angkutan barang di Tol Cipali" className="banner" width={799} height={535} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Bagikan detail</h4>
      <p>Asal, tujuan, detail muatan dan tanggal.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Tinjau estimasi</h4>
      <p>Lihat kisaran harga dan pilihan armada.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Konfirmasi</h4>
      <p>Sepakati tarif, penjemputan dan armada bersama tim kami.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Lacak</h4>
      <p>Ikuti pembaruan sampai tiba.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang kargo.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Apa yang perlu saya siapkan untuk memesan pengiriman kargo?</summary>
      <p>Asal, tujuan, jenis barang, berat dan tanggal jemput. Tarif final dikonfirmasi setelah tim kami meninjau muatan.</p>
     </details>
     <details>
      <summary>Bisakah saya mengirim muatan kecil?</summary>
      <p>Ya. Layanan parsial dan LTL kami menagih sesuai ruang yang dipakai muatan Anda.</p>
     </details>
     <details>
      <summary>Bagaimana saya tahu jika pengiriman terlambat?</summary>
      <p>Kami kabari lebih dulu, lengkap dengan alasan dan ETA baru.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/project-cargo"><i>08</i> 
      <h3>Project Cargo</h3> 
      <p>Muatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan langkah demi langkah.</p> 
      <em>→</em></Link><Link className="svc" href="/special-handling-cargo"><i>09</i> 
      <h3>Special Handling Cargo</h3> 
      <p>Pengangkutan aman untuk emas, kendaraan roda dua dan roda empat, dengan penanganan hati-hati dari penjemputan sampai pengiriman.</p> 
      <em>→</em></Link><Link className="svc" href="/dump-truck-rental"><i>01</i> 
      <h3>Sewa Dump Truck</h3> 
      <p>Dump truck CDD dan CDL untuk pekerjaan tanah, angkut dan proyek konstruksi.</p> 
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
