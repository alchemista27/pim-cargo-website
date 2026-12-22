import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/special-handling-cargo",
  title: "Special handling cargo: emas, motor dan mobil. | PIM Cargo",
  description: "Pengangkutan yang hati-hati dan aman untuk barang dan kendaraan bernilai tinggi, dari motor roda dua sampai mobil roda empat.",
  lang: 'id',
  image: "/images/pengangkutan-khusus-aman.webp",
  type: "website",
});

export default function SpecialHandlingCargoIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/special-handling-cargo"},{"name":"a>","path":"/special-handling-cargo"},{"name":"Services<","path":"/special-handling-cargo"},{"name":"a>","path":"/special-handling-cargo"},{"name":"Special Handling Cargo","path":"/special-handling-cargo"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Bisakah Anda mengangkut emas?","answer":"Ya. Kami sepakati penanganan dan pengaturan keamanan dengan Anda sebelum penjemputan."},{"question":"Bagaimana melindungi motor dan mobil?","answer":"Kendaraan diikat dan diperiksa sebelum dan sesudah pemuatan."},{"question":"Apakah Anda mengangkut satu atau beberapa kendaraan?","answer":"Keduanya. Kami bisa mengangkut satu kendaraan atau muatan car carrier penuh."}])} />
      <JsonLd data={buildServiceSchema({ name: "Special handling cargo: emas, motor dan mobil.", description: "Pengangkutan yang hati-hati dan aman untuk barang dan kendaraan bernilai tinggi, dari motor roda dua sampai mobil roda empat.", path: "/special-handling-cargo", lang: 'id', image: "/images/pengangkutan-khusus-aman.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Special Handling Cargo</p>
     <p className="eyebrow lt">Layanan 09 · Special Handling Cargo</p>
     <h1>Special handling cargo: emas, motor dan mobil.</h1>
     <p className="lead">Pengangkutan yang hati-hati dan aman untuk barang dan kendaraan bernilai tinggi, dari motor roda dua sampai mobil roda empat.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/pengangkutan-khusus-aman.webp" alt="Special handling cargo: emas, motor dan mobil." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Muatan bernilai, ditangani dengan ekstra hati-hati.</h2>
     <p className="lead">Sebagian muatan butuh lebih dari truk standar. Kami mengatur pemuatan dan pengikatan aman untuk kendaraan roda dua dan roda empat, serta menyepakati penanganan dan pengaturan keamanan untuk barang bernilai tinggi seperti emas sebelum pemindahan.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Emas dan barang bernilai tinggi lainnya, dengan pengaturan keamanan yang disepakati</li>
      <li>Kendaraan roda dua (motor dan skuter)</li>
      <li>Kendaraan roda empat (mobil dan kendaraan kecil)</li>
      <li>Pemuatan aman, pengikatan dan perlindungan</li>
      <li>Pemeriksaan dokumen dan serah terima</li>
      <li>Pembaruan status dan bukti pengiriman</li>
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
      <h4>Penanganan aman</h4>
      <p>Pemeriksaan tambahan saat muat dan bongkar.</p>
     </div>
     <div>
      <h4>Kendaraan siap</h4>
      <p>Motor dan mobil diikat aman untuk perjalanan.</p>
     </div>
     <div>
      <h4>Keamanan yang disepakati</h4>
      <p>Pengaturan dikonfirmasi sebelum penjemputan.</p>
     </div>
     <div>
      <h4>Serah terima bertanda tangan</h4>
      <p>Bukti pengiriman untuk setiap muatan.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/special-handling-kendaraan-emas.webp" alt="Special Handling Cargo" className="banner" width={1200} height={900} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Beri tahu kami apa yang Anda kirim</h4>
      <p>Jenis, nilai dan jumlah barang.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Rencanakan keamanan</h4>
      <p>Kendaraan, pengikatan atau keamanan disepakati.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Konfirmasi pemesanan</h4>
      <p>Tarif, jadwal dan serah terima disepakati.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Pindahkan dan serahkan</h4>
      <p>Terkirim dan ditandatangani.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang special handling cargo.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Bisakah Anda mengangkut emas?</summary>
      <p>Ya. Kami sepakati penanganan dan pengaturan keamanan dengan Anda sebelum penjemputan.</p>
     </details>
     <details>
      <summary>Bagaimana melindungi motor dan mobil?</summary>
      <p>Kendaraan diikat dan diperiksa sebelum dan sesudah pemuatan.</p>
     </details>
     <details>
      <summary>Apakah Anda mengangkut satu atau beberapa kendaraan?</summary>
      <p>Keduanya. Kami bisa mengangkut satu kendaraan atau muatan car carrier penuh.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/dump-truck-rental"><i>01</i> 
      <h3>Sewa Dump Truck</h3> 
      <p>Dump truck CDD dan CDL untuk pekerjaan tanah, angkut dan proyek konstruksi.</p> 
      <em>→</em></Link><Link className="svc" href="/box-rental"><i>02</i> 
      <h3>Sewa Box</h3> 
      <p>Truk box tertutup untuk barang berpalet dan kemasan, disewa harian, mingguan atau per proyek.</p> 
      <em>→</em></Link><Link className="svc" href="/refrigerated-rental"><i>03</i> 
      <h3>Sewa Refrigerated</h3> 
      <p>Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.</p> 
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
