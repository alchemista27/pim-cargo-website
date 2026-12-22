import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/refrigerated-rental",
  title: "Sewa truk refrigerated untuk muatan sensitif suhu. | PIM Cargo",
  description: "Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.",
  lang: 'id',
  image: "/images/sewa-truk-pendingin-reefer.webp",
  type: "website",
});

export default function RefrigeratedRentalIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/refrigerated-rental"},{"name":"a>","path":"/refrigerated-rental"},{"name":"Services<","path":"/refrigerated-rental"},{"name":"a>","path":"/refrigerated-rental"},{"name":"Sewa Refrigerated","path":"/refrigerated-rental"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Kapan saya perlu truk refrigerated?","answer":"Saat barang harus tetap dalam rentang suhu tertentu selama pengangkutan."},{"question":"Bisakah menjaga suhu tertentu?","answer":"Kami konfirmasi suhu setel sebelum pemesanan, sehingga Anda tahu truk mampu memenuhinya."},{"question":"Apakah sopir sudah termasuk?","answer":"Tanyakan saat Anda memesan. Kami bisa mengatur satu dengan truknya."}])} />
      <JsonLd data={buildServiceSchema({ name: "Sewa truk refrigerated untuk muatan sensitif suhu.", description: "Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.", path: "/refrigerated-rental", lang: 'id', image: "/images/sewa-truk-pendingin-reefer.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Sewa Refrigerated</p>
     <p className="eyebrow lt">Layanan 03 · Sewa Refrigerated</p>
     <h1>Sewa truk refrigerated untuk muatan sensitif suhu.</h1>
     <p className="lead">Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/sewa-truk-pendingin-reefer.webp" alt="Sewa truk refrigerated untuk muatan sensitif suhu." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Dingin di bagian yang penting, dari muat sampai antar.</h2>
     <p className="lead">Pilih truk box refrigerated saat barang harus tetap dalam suhu tertentu. Konfirmasi suhu setel sebelum memesan, dan kami akan bagikan data suhu selama perjalanan bila diperlukan.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Truk box refrigerated untuk muatan bersuhu terkontrol</li>
      <li>Suhu setel dikonfirmasi sebelum pemuatan</li>
      <li>Sewa harian, mingguan dan berbasis proyek</li>
      <li>Sopir tersedia atas permintaan</li>
      <li>Data suhu dibagikan atas permintaan</li>
      <li>Penawaran dikonfirmasi sebelum Anda memesan</li>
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
      <h4>Kendali suhu setel</h4>
      <p>Suhu disepakati sebelum pemuatan.</p>
     </div>
     <div>
      <h4>Makanan dan obat</h4>
      <p>Cocok untuk barang sensitif.</p>
     </div>
     <div>
      <h4>Sewa fleksibel</h4>
      <p>Harian, mingguan atau per proyek.</p>
     </div>
     <div>
      <h4>Catatan atas permintaan</h4>
      <p>Data suhu dibagikan untuk penerima Anda.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/truk-pendingin-cold-chain.webp" alt="Sewa Refrigerated" className="banner" width={667} height={1000} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Beri tahu kami muatan Anda</h4>
      <p>Barang, volume dan suhu yang dibutuhkan.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Konfirmasi suhu setel</h4>
      <p>Kami pastikan truk mampu memuatnya.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Konfirmasi pemesanan</h4>
      <p>Tarif dan jadwal disepakati tertulis.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Siap dimuat</h4>
      <p>Truk diantar siap dimuat.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang sewa refrigerated.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Kapan saya perlu truk refrigerated?</summary>
      <p>Saat barang harus tetap dalam rentang suhu tertentu selama pengangkutan.</p>
     </details>
     <details>
      <summary>Bisakah menjaga suhu tertentu?</summary>
      <p>Kami konfirmasi suhu setel sebelum pemesanan, sehingga Anda tahu truk mampu memenuhinya.</p>
     </details>
     <details>
      <summary>Apakah sopir sudah termasuk?</summary>
      <p>Tanyakan saat Anda memesan. Kami bisa mengatur satu dengan truknya.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/relocation-service"><i>04</i> 
      <h3>Layanan Relokasi</h3> 
      <p>Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan sampai penempatan.</p> 
      <em>→</em></Link><Link className="svc" href="/warehouse-service"><i>05</i> 
      <h3>Layanan Gudang</h3> 
      <p>Dukungan penyimpanan, penanganan dan pergerakan stok, dengan catatan stok yang bisa Anda periksa.</p> 
      <em>→</em></Link><Link className="svc" href="/lubricant-sales-agent"><i>06</i> 
      <h3>Agen Penjualan Pelumas</h3> 
      <p>Pelumas mesin, hidrolik dan gardan untuk armada dump truck, dengan pemesanan ulang terjadwal.</p> 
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
