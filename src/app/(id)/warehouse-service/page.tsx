import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/warehouse-service",
  title: "Layanan gudang untuk penyimpanan dan pergerakan stok. | PIM Cargo",
  description: "Dukungan penyimpanan, penanganan dan pergerakan stok, agar barang Anda tertata dan siap dikirim.",
  lang: 'id',
  image: "/images/layanan-gudang-penyimpanan.webp",
  type: "website",
});

export default function WarehouseServiceIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/warehouse-service"},{"name":"a>","path":"/warehouse-service"},{"name":"Services<","path":"/warehouse-service"},{"name":"a>","path":"/warehouse-service"},{"name":"Layanan Gudang","path":"/warehouse-service"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Berapa lama saya bisa menyimpan barang?","answer":"Masa penyimpanan fleksibel dan disepakati bersama Anda."},{"question":"Apakah stok bisa dilacak?","answer":"Ya. Anda bisa memeriksa catatan stok barang Anda."},{"question":"Bisakah gudang dihubungkan dengan trucking?","answer":"Ya. Truk kami bisa menjemput dan mengantar dari dan ke gudang."}])} />
      <JsonLd data={buildServiceSchema({ name: "Layanan gudang untuk penyimpanan dan pergerakan stok.", description: "Dukungan penyimpanan, penanganan dan pergerakan stok, agar barang Anda tertata dan siap dikirim.", path: "/warehouse-service", lang: 'id', image: "/images/layanan-gudang-penyimpanan.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Layanan Gudang</p>
     <p className="eyebrow lt">Layanan 05 · Layanan Gudang</p>
     <h1>Layanan gudang untuk penyimpanan dan pergerakan stok.</h1>
     <p className="lead">Dukungan penyimpanan, penanganan dan pergerakan stok, agar barang Anda tertata dan siap dikirim.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/layanan-gudang-penyimpanan.webp" alt="Layanan gudang untuk penyimpanan dan pergerakan stok." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Ruang tertata, ditangani dengan hati-hati.</h2>
     <p className="lead">Kami menyimpan dan menangani barang di gudang yang tertata, menjaga catatan stok yang bisa Anda periksa, dan memindahkan barang masuk dan keluar sesuai jadwal bisnis Anda.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Penyimpanan untuk barang berpalet dan kemasan</li>
      <li>Penerimaan, penyimpanan dan dispatch</li>
      <li>Catatan stok yang bisa Anda periksa</li>
      <li>Pick and pack untuk pesanan keluar</li>
      <li>Terhubung dengan layanan kargo darat kami</li>
      <li>Periode penyimpanan fleksibel</li>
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
      <h4>Rak tertata</h4>
      <p>Barang disimpan per palet dan lokasi.</p>
     </div>
     <div>
      <h4>Visibilitas stok</h4>
      <p>Catatan stok yang bisa Anda periksa.</p>
     </div>
     <div>
      <h4>Siap dispatch</h4>
      <p>Pesanan diambil dan dimuat tepat waktu.</p>
     </div>
     <div>
      <h4>Terhubung dengan transportasi</h4>
      <p>Truk kami menjemput dan mengantar dari gudang.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/operasional-gudang-palet.webp" alt="Layanan Gudang" className="banner" width={667} height={1000} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Bagikan stok Anda</h4>
      <p>Jenis, volume dan kebutuhan penanganan.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Rencanakan ruangnya</h4>
      <p>Kami sepakati area dan masa penyimpanan.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Terima barang</h4>
      <p>Barang dicek masuk dan dicatat.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Simpan dan kirim</h4>
      <p>Barang disimpan dan dikirim sesuai jadwal.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang layanan gudang.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Berapa lama saya bisa menyimpan barang?</summary>
      <p>Masa penyimpanan fleksibel dan disepakati bersama Anda.</p>
     </details>
     <details>
      <summary>Apakah stok bisa dilacak?</summary>
      <p>Ya. Anda bisa memeriksa catatan stok barang Anda.</p>
     </details>
     <details>
      <summary>Bisakah gudang dihubungkan dengan trucking?</summary>
      <p>Ya. Truk kami bisa menjemput dan mengantar dari dan ke gudang.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/lubricant-sales-agent"><i>06</i> 
      <h3>Agen Penjualan Pelumas</h3> 
      <p>Pelumas mesin, hidrolik dan gardan untuk armada dump truck, dengan pemesanan ulang terjadwal.</p> 
      <em>→</em></Link><Link className="svc" href="/cargo"><i>07</i> 
      <h3>Kargo</h3> 
      <p>Kargo darat dengan armada sendiri, dispatch yang terus memberi kabar dari penjemputan sampai pengiriman.</p> 
      <em>→</em></Link><Link className="svc" href="/project-cargo"><i>08</i> 
      <h3>Project Cargo</h3> 
      <p>Muatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan langkah demi langkah.</p> 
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
