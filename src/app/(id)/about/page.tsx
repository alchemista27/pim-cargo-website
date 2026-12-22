import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { StatsCounter } from '@/components/StatsCounter';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/about",
  title: "Kargo darat yang dibangun di atas ketepatan dan kepercayaan. | PIM Cargo",
  description: "Sejak awal, kami menjalankan armada sendiri, mengkoordinasi dispatch dengan rapat, dan memberi satu kontak untuk setiap pengiriman dari penjemputan sampai pengantaran.",
  lang: 'id',
  image: "/images/armada-truk-jalan-tol-pim.webp",
  type: "website",
});

const PAGE_STATS = null;

export default function AboutIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/about"},{"name":"a>","path":"/about"},{"name":"Tentang","path":"/about"}], 'id')} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / Tentang</p>
     <p className="eyebrow lt">Tentang PT Permata Indika Mandiri</p>
     <h1>Kargo darat yang dibangun di atas ketepatan dan kepercayaan.</h1>
     <p className="lead">Sejak awal, kami menjalankan armada sendiri, mengkoordinasi dispatch dengan rapat, dan memberi satu kontak untuk setiap pengiriman dari penjemputan sampai pengantaran.</p>
    </div>
    <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Truk kargo di jalan tol" width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Siapa kami</p>
     <h2>Mitra logistik darat bagi bisnis yang tidak bisa menanggung pengiriman terlambat tanpa pemberitahuan.</h2>
     <p className="lead">PT Permata Indika Mandiri mengirim kargo darat ke seluruh Indonesia. Kami menangani muatan box, refrigerated, flatbed dan trailer, serta rute khusus untuk pelanggan dengan jadwal rutin.</p>
     <p>Setiap pengiriman dilacak sejak awal. Jika ada masalah di jalan, kami kabari lebih dulu, jelaskan penyebabnya, dan bagikan ETA terbaru.</p>
    </div>
    <dl className="facts">
     <div>
      <dt>Bentuk badan hukum</dt>
      <dd>Perseroan terbatas (PT)</dd>
     </div>
     <div>
      <dt>Layanan</dt>
      <dd>Kargo darat, khusus, LTL dan muatan parsial</dd>
     </div>
     <div>
      <dt>Cakupan</dt>
      <dd>Seluruh Indonesia</dd>
     </div>
     <div>
      <dt>Jenis armada</dt>
      <dd>Truk box (CDD/Fuso), refrigerated, trailer dan flatbed</dd>
     </div>
     <div>
      <dt>Operasional</dt>
      <dd>Dispatch siaga 24 jam</dd>
     </div>
    </dl>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Arah kami</p>
    <h2>Yang kami kerjakan setiap hari.</h2>
    <div className="vm">
     <div className="dark">
      <h3>Visi</h3>
      <p>Menjadi mitra kargo darat paling andal di Indonesia, dengan ketepatan waktu dan keterbukaan sebagai ukuran utama kami.</p>
     </div>
     <div>
      <h3>Misi</h3>
      <ul>
       <li>Antar tepat waktu, dengan status dan ETA selalu diperbarui.</li>
       <li>Verifikasi setiap penjemputan dengan PIN pengiriman.</li>
       <li>Kami menjaga armada dan sopir tetap terawat dan disiplin di jalan.</li>
      </ul>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Nilai kami</p>
    <h2>Empat prinsip yang kami pegang di setiap pengiriman.</h2>
    <div className="vals">
     <div>
      <h4>Tepat waktu</h4>
      <p>Kami merencanakan jadwal jemput dan antar dengan jujur, lalu mengawalnya sampai selesai.</p>
     </div>
     <div>
      <h4>Transparan</h4>
      <p>Keterlambatan dijelaskan dengan alasan nyata, tidak pernah disembunyikan.</p>
     </div>
     <div>
      <h4>Aman</h4>
      <p>Penjemputan terverifikasi, muatan terjaga, dan bukti pengiriman selalu tersedia.</p>
     </div>
     <div>
      <h4>Tutup</h4>
      <p>Satu koordinator khusus yang mengenal muatan dan kebutuhan Anda.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec navy">
   <div className="wrap">
    <p className="eyebrow lt">Kapasitas kami</p>
    <h2>Armada sendiri, didukung mitra terpercaya.</h2>
    <div className="band" style={{ marginTop: "40px" }}>
     <div>
      <b>Armada sendiri</b><span>Dikelola lewat dispatch pusat</span>
     </div>
     <div>
      <b>Mitra armada</b><span>Kapasitas tambahan di rute lain</span>
     </div>
     <div>
      <b>Dispatch 24/7</b><span>Siaga untuk setiap perubahan status</span>
     </div>
     <div>
      <b>Bukti pengiriman</b><span>Tanda terima bertanda tangan untuk setiap pengiriman</span>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Kantor pusat</p>
    <p className="lead" style={{ marginBottom: "40px" }}>Green Lake View Apartemen C1170, Jl. Dewi Sartika H. Sueb No. 28, RT 003/RW 001, Cipayung, Ciputat, Kota Tangerang Selatan, Banten</p>
    <p className="eyebrow">Informasi hukum</p>
    <h2>Perusahaan terdaftar dan berizin.</h2>
    <div className="legal-grid">
     <div>
      <h3>Pendaftaran Perusahaan</h3>
      <ul>
       <li>Akta Pendirian No. 11, 27 September 2017 (Notaris Bahder Djohan Razak, S.H., Sp.N)</li>
       <li>Surat Keputusan Kementerian Hukum dan HAM No. AHU-0044497.AH.01.01.Tahun 2017, diterbitkan 9 Oktober 2017</li>
       <li>Nomor Daftar Perusahaan AHU-0125458.AH.01.11.Tahun 2017, 9 Oktober 2017</li>
      </ul>
     </div>
     <div>
      <h3>Izin Usaha (NIB)</h3>
      <ul>
       <li>Nomor NIB: 0220505940015</li>
       <li>NPWP: 82.955.423.7-453.000</li>
      </ul>
     </div>
    </div>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <div>
     <h2>Mencari solusi pengiriman kargo yang andal?</h2>
     <p className="cta-txt">Kami menawarkan layanan kargo yang efisien, aman, dan hemat biaya agar pengiriman Anda sampai dengan selamat dan tepat waktu. Biarkan kami mengurus kebutuhan logistik Anda dengan profesionalisme dan kepedulian. Muatan Anda, komitmen kami!</p>
     <p className="cta-txt">Email: <a href="mailto:CS@permataindika.com">CS@permataindika.com</a></p>
    </div>
    <Link className="btn ghost big" href="/#quote">Minta penawaran</Link>
   </div>
  </section>
    </>
  );
}
