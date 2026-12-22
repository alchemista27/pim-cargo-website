import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/relocation-service",
  title: "Layanan relokasi untuk kantor, stok dan peralatan. | PIM Cargo",
  description: "Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan dan pemuatan sampai bongkar dan penempatan.",
  lang: 'id',
  image: "/images/jasa-relokasi-peralatan.webp",
  type: "website",
});

export default function RelocationServiceIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/relocation-service"},{"name":"a>","path":"/relocation-service"},{"name":"Services<","path":"/relocation-service"},{"name":"a>","path":"/relocation-service"},{"name":"Layanan Relokasi","path":"/relocation-service"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Bisakah hanya memindahkan sebagian kantor?","answer":"Ya. Kami bisa memindahkan satu departemen, peralatan atau stok saja."},{"question":"Apakah Anda menangani pengemasan?","answer":"Ya. Kami kemas dan beri label barang, atau bekerja dengan kemasan yang sudah Anda siapkan."},{"question":"Apakah bisa dipindahkan di luar jam kerja?","answer":"Jika lokasi memungkinkan, kami bisa merencanakan pemindahan di luar jam kerja."}])} />
      <JsonLd data={buildServiceSchema({ name: "Layanan relokasi untuk kantor, stok dan peralatan.", description: "Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan dan pemuatan sampai bongkar dan penempatan.", path: "/relocation-service", lang: 'id', image: "/images/jasa-relokasi-peralatan.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Layanan Relokasi</p>
     <p className="eyebrow lt">Layanan 04 · Layanan Relokasi</p>
     <h1>Layanan relokasi untuk kantor, stok dan peralatan.</h1>
     <p className="lead">Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan dan pemuatan sampai bongkar dan penempatan.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/jasa-relokasi-peralatan.webp" alt="Layanan relokasi untuk kantor, stok dan peralatan." width={667} height={1000} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Memindahkan bisnis, bukan sekadar box.</h2>
     <p className="lead">Relokasi menyentuh semuanya sekaligus. Kami merencanakan pindahan bersama Anda, mengemas dan memberi label setiap barang, mengangkutnya dengan truk yang tepat, dan mengecek barang masuk di lokasi baru.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Survei lokasi dan perencanaan pindahan</li>
      <li>Pengemasan dan pelabelan barang</li>
      <li>Pemuatan, pengangkutan dan pembongkaran</li>
      <li>Penanganan perabot dan peralatan kantor</li>
      <li>Pergerakan stok dan inventaris</li>
      <li>Pengecekan inventaris di lokasi baru</li>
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
      <h4>Pemindahan terencana</h4>
      <p>Jadwal yang sesuai jam kerja Anda.</p>
     </div>
     <div>
      <h4>Barang berlabel</h4>
      <p>Setiap box dipetakan ke ruangannya.</p>
     </div>
     <div>
      <h4>Truk yang tepat</h4>
      <p>Disesuaikan dengan barang Anda.</p>
     </div>
     <div>
      <h4>Sudah dicek masuk</h4>
      <p>Inventaris dikonfirmasi di lokasi baru.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/tim-relokasi-kantor.webp" alt="Layanan Relokasi" className="banner" width={667} height={1000} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Survei lokasi</h4>
      <p>Kami meninjau kedua lokasi dan barangnya.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Rencana pindah</h4>
      <p>Jadwal, tim dan truk disepakati.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Kemas dan pindahkan</h4>
      <p>Barang dikemas, diberi label dan diangkut.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Cek masuk</h4>
      <p>Semuanya dikonfirmasi di lokasi baru.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang layanan relokasi.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Bisakah hanya memindahkan sebagian kantor?</summary>
      <p>Ya. Kami bisa memindahkan satu departemen, peralatan atau stok saja.</p>
     </details>
     <details>
      <summary>Apakah Anda menangani pengemasan?</summary>
      <p>Ya. Kami kemas dan beri label barang, atau bekerja dengan kemasan yang sudah Anda siapkan.</p>
     </details>
     <details>
      <summary>Apakah bisa dipindahkan di luar jam kerja?</summary>
      <p>Jika lokasi memungkinkan, kami bisa merencanakan pemindahan di luar jam kerja.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/warehouse-service"><i>05</i> 
      <h3>Layanan Gudang</h3> 
      <p>Dukungan penyimpanan, penanganan dan pergerakan stok, dengan catatan stok yang bisa Anda periksa.</p> 
      <em>→</em></Link><Link className="svc" href="/lubricant-sales-agent"><i>06</i> 
      <h3>Agen Penjualan Pelumas</h3> 
      <p>Pelumas mesin, hidrolik dan gardan untuk armada dump truck, dengan pemesanan ulang terjadwal.</p> 
      <em>→</em></Link><Link className="svc" href="/cargo"><i>07</i> 
      <h3>Kargo</h3> 
      <p>Kargo darat dengan armada sendiri, dispatch yang terus memberi kabar dari penjemputan sampai pengiriman.</p> 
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
