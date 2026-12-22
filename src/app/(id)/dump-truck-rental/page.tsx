import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/dump-truck-rental",
  title: "Sewa dump truck, CDD dan CDL. | PIM Cargo",
  description: "Dump truck untuk pekerjaan tanah, angkut material tambang dan proyek konstruksi, kelas CDD dan CDL.",
  lang: 'id',
  image: "/images/sewa-dump-truck-cdd-cdl.webp",
  type: "website",
});

export default function DumpTruckRentalIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/dump-truck-rental"},{"name":"a>","path":"/dump-truck-rental"},{"name":"Services<","path":"/dump-truck-rental"},{"name":"a>","path":"/dump-truck-rental"},{"name":"Sewa Dump Truck","path":"/dump-truck-rental"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Kelas mana yang sebaiknya saya pilih?","answer":"CDD untuk lokasi lebih sempit dan jarak lebih pendek, CDL untuk volume besar dan jarak lebih jauh."},{"question":"Bisakah Anda menyediakan sopir?","answer":"Ya, sopir tersedia atas permintaan. Beri tahu kami saat memesan."},{"question":"Apakah ada masa sewa minimum?","answer":"Tergantung proyeknya. Syarat harian, mingguan dan berbasis proyek tersedia."}])} />
      <JsonLd data={buildServiceSchema({ name: "Sewa dump truck, CDD dan CDL.", description: "Dump truck untuk pekerjaan tanah, angkut material tambang dan proyek konstruksi, kelas CDD dan CDL.", path: "/dump-truck-rental", lang: 'id', image: "/images/sewa-dump-truck-cdd-cdl.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Sewa Dump Truck</p>
     <p className="eyebrow lt">Layanan 01 · Sewa Dump Truck</p>
     <h1>Sewa dump truck, CDD dan CDL.</h1>
     <p className="lead">Dump truck untuk pekerjaan tanah, angkut material tambang dan proyek konstruksi, kelas CDD dan CDL.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="Sewa dump truck, CDD dan CDL." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Kelas dump truck yang tepat untuk lokasi dan volume Anda.</h2>
     <p className="lead">Truk CDD cocok untuk lokasi sempit dan jarak pendek. Truk CDL membawa volume lebih besar dengan jarak lebih jauh. Kami sesuaikan kelasnya dengan proyek Anda dan memberi penawaran dengan jelas.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Dump truck CDD untuk lokasi sempit dan jarak pendek</li>
      <li>Dump truck CDL untuk volume besar</li>
      <li>Sewa harian, mingguan dan berbasis proyek</li>
      <li>Sopir tersedia atas permintaan</li>
      <li>Setiap truk diperiksa sebelum serah terima</li>
      <li>Tarif ditawarkan per proyek, tertulis</li>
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
      <h4>Kelas CDD</h4>
      <p>Kompak dan mudah manuver untuk lokasi sempit.</p>
     </div>
     <div>
      <h4>Kelas CDL</h4>
      <p>Kapasitas lebih besar untuk perjalanan jauh.</p>
     </div>
     <div>
      <h4>Syarat fleksibel</h4>
      <p>Harian, mingguan atau untuk seluruh proyek.</p>
     </div>
     <div>
      <h4>Siap bekerja</h4>
      <p>Dicek dan diantar ke lokasi Anda.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/dump-truck-proyek-konstruksi.webp" alt="Sewa Dump Truck" className="banner" width={1200} height={900} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Beri tahu kami proyek Anda</h4>
      <p>Lokasi, material, volume dan jarak.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Pilih kelas</h4>
      <p>CDD atau CDL, dan lama sewa.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Konfirmasi tarif</h4>
      <p>Penawaran tertulis sebelum truk berangkat.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Pengiriman ke lokasi</h4>
      <p>Truk datang siap bekerja.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang sewa dump truck.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Kelas mana yang sebaiknya saya pilih?</summary>
      <p>CDD untuk lokasi lebih sempit dan jarak lebih pendek, CDL untuk volume besar dan jarak lebih jauh.</p>
     </details>
     <details>
      <summary>Bisakah Anda menyediakan sopir?</summary>
      <p>Ya, sopir tersedia atas permintaan. Beri tahu kami saat memesan.</p>
     </details>
     <details>
      <summary>Apakah ada masa sewa minimum?</summary>
      <p>Tergantung proyeknya. Syarat harian, mingguan dan berbasis proyek tersedia.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/box-rental"><i>02</i> 
      <h3>Sewa Box</h3> 
      <p>Truk box tertutup untuk barang berpalet dan kemasan, disewa harian, mingguan atau per proyek.</p> 
      <em>→</em></Link><Link className="svc" href="/refrigerated-rental"><i>03</i> 
      <h3>Sewa Refrigerated</h3> 
      <p>Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.</p> 
      <em>→</em></Link><Link className="svc" href="/relocation-service"><i>04</i> 
      <h3>Layanan Relokasi</h3> 
      <p>Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan sampai penempatan.</p> 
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
