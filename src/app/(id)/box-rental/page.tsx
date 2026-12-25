import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/box-rental",
  title: "Sewa box untuk barang kering dan kemasan. | PIM Cargo",
  description: "Truk box tertutup non-refrigerated untuk muatan berpalet dan kemasan, disewa harian, mingguan atau per proyek.",
  lang: 'id',
  image: "/images/foto-revisi-box-rental.webp",
  type: "website",
});

export default function BoxRentalIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/box-rental"},{"name":"a>","path":"/box-rental"},{"name":"Services<","path":"/box-rental"},{"name":"a>","path":"/box-rental"},{"name":"Sewa Box","path":"/box-rental"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Kapan box non-refrigerated sudah cukup?","answer":"Saat barang Anda tidak perlu suhu tertentu selama pengangkutan."},{"question":"Bisakah sewa untuk satu hari?","answer":"Ya. Sewa harian tersedia, tergantung ketersediaan."},{"question":"Apakah sopir sudah termasuk?","answer":"Tanyakan saat Anda memesan. Kami bisa mengatur satu dengan truknya."}])} />
      <JsonLd data={buildServiceSchema({ name: "Sewa box untuk barang kering dan kemasan.", description: "Truk box tertutup non-refrigerated untuk muatan berpalet dan kemasan, disewa harian, mingguan atau per proyek.", path: "/box-rental", lang: 'id', image: "/images/foto-revisi-box-rental.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Sewa Box</p>
     <p className="eyebrow lt">Layanan 02 · Sewa Box</p>
     <h1>Sewa box untuk barang kering dan kemasan.</h1>
     <p className="lead">Truk box tertutup non-refrigerated untuk muatan berpalet dan kemasan, disewa harian, mingguan atau per proyek.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img className="box-rental-hero-image" src="/images/foto-revisi-box-rental.webp" alt="Truk box merah mengangkut kargo tertutup" width={1200} height={717} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Box tertutup untuk barang yang tidak perlu kontrol suhu.</h2>
     <p className="lead">Truk box non-refrigerated melindungi palet dan kemasan dari hujan, debu dan kerusakan saat ditangani. Beri tahu kami muatan Anda, kami konfirmasi ukuran truk dan lama sewa.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Truk box tertutup untuk barang berpalet dan kemasan</li>
      <li>Sewa harian, mingguan dan bulanan</li>
      <li>Sopir tersedia atas permintaan</li>
      <li>Dukungan dispatch di setiap perjalanan</li>
      <li>Truk diperiksa sebelum serah terima</li>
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
      <h4>Bak tertutup</h4>
      <p>Menjaga barang tetap kering dan terlindungi di jalan.</p>
     </div>
     <div>
      <h4>Sewa fleksibel</h4>
      <p>Harian, mingguan atau bulanan.</p>
     </div>
     <div>
      <h4>Dukungan dispatch</h4>
      <p>Kami memberi kabar di setiap perjalanan.</p>
     </div>
     <div>
      <h4>Diperiksa sebelum dipakai</h4>
      <p>Setiap truk diperiksa sebelum serah terima.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/armada-truk-box-pengiriman.webp" alt="Sewa Box" className="banner" width={1200} height={801} loading="lazy" decoding="async" />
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
      <p>Jenis barang, ukuran dan berat.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Pilih truknya</h4>
      <p>Ukuran dan lama sewa.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Konfirmasi pemesanan</h4>
      <p>Tarif dan jadwal disepakati tertulis.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Siap dimuat</h4>
      <p>Truk diantar ke titik jemput Anda.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang sewa box.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Kapan box non-refrigerated sudah cukup?</summary>
      <p>Saat barang Anda tidak perlu suhu tertentu selama pengangkutan.</p>
     </details>
     <details>
      <summary>Bisakah sewa untuk satu hari?</summary>
      <p>Ya. Sewa harian tersedia, tergantung ketersediaan.</p>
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
     <Link className="svc" href="/refrigerated-rental"><i>03</i> 
      <h3>Sewa Refrigerated</h3> 
      <p>Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.</p> 
      <em>→</em></Link><Link className="svc" href="/relocation-service"><i>04</i> 
      <h3>Layanan Relokasi</h3> 
      <p>Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan sampai penempatan.</p> 
      <em>→</em></Link><Link className="svc" href="/warehouse-service"><i>05</i> 
      <h3>Layanan Gudang</h3> 
      <p>Dukungan penyimpanan, penanganan dan pergerakan stok, dengan catatan stok yang bisa Anda periksa.</p> 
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
