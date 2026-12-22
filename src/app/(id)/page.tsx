import Link from 'next/link';
import type { Metadata } from 'next';
import { HomeServicesPager } from '@/components/HomeServicesPager';
import { JsonLd } from '@/components/JsonLd';
import { PopularRoutesSection } from '@/components/PopularRoutesSection';
import { QuickEstimateForm } from '@/components/QuickEstimateForm';
import { QuoteForm } from '@/components/QuoteForm';
import { StatsCounter } from '@/components/StatsCounter';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: "PIM Cargo - Perusahaan Kargo Darat Kokoh & Terpercaya",
  description: "PT Permata Indika Mandiri mengirim kargo darat dengan armada sendiri, pembaruan perjalanan yang proaktif, dan satu kontak yang mengurus muatan Anda dari penjemputan sampai diterima.",
  lang: 'id',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

const PAGE_STATS = [
  {
    "value": 98,
    "suffix": "%",
    "label": "Tepat waktu"
  },
  {
    "value": 240,
    "suffix": "+",
    "label": "Armada sendiri"
  },
  {
    "value": 24,
    "suffix": "/7",
    "label": "Dispatch siaga"
  },
  {
    "value": 12,
    "suffix": "M",
    "label": "Km per tahun"
  }
];

export default function HomeIdPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema([{"question":"Apa yang perlu saya siapkan untuk minta penawaran?","answer":"Asal, tujuan, jenis barang, berat dan tanggal jemput. Tarif final dikonfirmasi setelah tim kami meninjau muatan."},{"question":"Apakah PIM memakai armada mitra?","answer":"Ya, mitra terpilih dipakai untuk menambah rute dan kapasitas bila diperlukan."},{"question":"Bagaimana saya memverifikasi sopir sebelum muatan diserahkan?","answer":"Cocokkan KTP sopir dengan PIN pengiriman yang kami kirim sebelum penjemputan."},{"question":"Bisakah Anda bantu menentukan kelas LTL?","answer":"Ya. Kirim dimensi, berat dan kemasannya, dan kami bantu hitungkan."},{"question":"Biaya tambahan apa yang mungkin berlaku?","answer":"Waktu tunggu, pemuatan dan pembongkaran khusus, serta akses terbatas bisa dikenakan biaya. Semuanya tercantum di penawaran."}])} />
      <section className="hero">
   <div className="wrap hero-in">
    <div>
     <p className="eyebrow">Kargo darat · Seluruh Indonesia</p>
     <h1>Pengiriman Anda tiba tepat waktu, tanpa drama.</h1>
     <p className="lead">PT Permata Indika Mandiri mengirim kargo darat dengan armada sendiri, pembaruan perjalanan yang proaktif, dan satu kontak yang mengurus muatan Anda dari penjemputan sampai diterima.</p>
     <div className="row">
      <a className="btn cta-b big" href="#quote">Minta penawaran</a><Link className="btn ghost big" href="/services">Lihat rute kami</Link>
     </div>
    </div>
    <QuickEstimateForm />
   </div>
  </section>
  <section className="strip">
   <p>Dipercaya oleh bisnis yang menjaga rantai pasok tetap berjalan</p>
   <div className="marq">
    <div className="track">
     <span>Nusantara Pangan</span><span>Bina Konstruksi</span><span>Samudra Retail</span><span>Karya Baja</span><span>Tani Makmur</span><span>Arunika Farma</span><span>Nusantara Pangan</span><span>Bina Konstruksi</span><span>Samudra Retail</span><span>Karya Baja</span><span>Tani Makmur</span><span>Arunika Farma</span>
    </div>
   </div>
  </section>
  <section id="about" className="sec">
   <div className="wrap two">
    <div className="imgs">
     <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Truk di jalan tol" width={1200} height={800} loading="lazy" decoding="async" /> <Link className="film" href="/about"><b>▶</b><span>Ikut perjalanan: Jakarta–Surabaya<small>Video 2 menit</small></span></Link>
    </div>
    <div>
     <p className="eyebrow">Tentang PIM</p>
     <h2>Kargo darat yang dirancang untuk muatan Anda.</h2>
     <p className="lead">Kami menjalankan armada sendiri dengan dispatch terkoordinasi, pembaruan status yang bisa langsung Anda tindak lanjuti, dan verifikasi penjemputan dengan PIN unik untuk setiap pengiriman.</p>
     <Link className="btn" href="/about">Pelajari lebih lanjut tentang kami</Link>
    </div>
   </div>
   <StatsCounter items={PAGE_STATS} />
   </section>
  <section id="services" className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Layanan</p>
    <h2>Layanan kami, satu mitra yang bertanggung jawab.</h2>
    <HomeServicesPager />
    <Link className="btn" href="/services" style={{ marginTop: "36px" }}>Lihat semua layanan</Link>
   </div>
  </section>
  <section className="sec">
   <div className="wrap two rev">
    <div>
     <p className="eyebrow">Mengapa memilih PIM</p>
     <h2>Jika ada masalah, Anda mendengarnya dari kami lebih dulu.</h2>
     <ul className="why">
      <li><b>Satu koordinator khusus</b>Dari penawaran sampai pengiriman.</li>
      <li><b>Notifikasi status & ETA</b>Tidak perlu terus menelepon kami.</li>
      <li><b>Penjemputan terverifikasi</b>Kami pastikan data sopir dan penjemputan cocok.</li>
     </ul>
    </div>
    <div className="imgs two-i">
     <img src="/images/petugas-dispatch-pim-cargo.webp" alt="Petugas dispatch" width={1200} height={675} loading="lazy" decoding="async" /><img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="Trailer di dok muat" width={1200} height={800} loading="lazy" decoding="async" />
    </div>
   </div>
  </section>
  <section id="how" className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari penawaran sampai bukti pengiriman dalam empat langkah.</h2>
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
      <p>Sepakati tarif, waktu jemput dan armada bersama tim kami.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Lacak</h4>
      <p>Ikuti pembaruan sampai tiba dan terima bukti pengiriman.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Pelacakan</p>
     <h2>Keterlambatan dijelaskan, tidak disembunyikan.</h2>
     <p className="lead">Setiap pengiriman menampilkan tahap jemput dan antar, alasan keterlambatan, ETA terbaru, dan bukti pengiriman bertanda tangan.</p>
     <Link className="btn" href="/services">Jelajahi layanan kami</Link>
    </div>
    <div className="card track-card">
     <div className="th">
      <b>Pengiriman PIM-4821</b><span>Jakarta → Surabaya</span>
     </div>
     <div className="late">Terlambat sekitar 3 jam karena cuaca buruk</div>
     <p className="eta">ETA baru: Rabu 18:30 · Penerima sudah diberi tahu</p>
     <ol className="tl">
      <li className="done">Sudah dijemput</li>
      <li className="done">Dalam perjalanan</li>
      <li>Sedang diantar</li>
      <li className="muted">Bukti pengiriman menyusul</li>
     </ol>
    </div>
   </div>
  </section>
  <section id="stories" className="sec navy">
   <div className="wrap">
    <p className="eyebrow lt">Testimoni</p>
    <h2>Apa kata pelanggan kami.</h2>
    <div className="grid4">
     <figure>
      <img src="/images/testimoni-koordinator-pengiriman.webp" alt="Koordinator pengiriman memeriksa jadwal pengiriman" width={534} height={800} loading="lazy" decoding="async" />
      <blockquote>"ETA selalu jelas, setiap kali."</blockquote>
      <figcaption>Koordinator pengiriman</figcaption>
     </figure>
     <figure>
      <img src="/images/testimoni-manajer-cold-chain.webp" alt="Manajer cold-chain memeriksa suhu gudang" width={533} height={800} loading="lazy" decoding="async" />
      <blockquote>"Mereka memberi tahu masalah cold-chain sebelum kami bertanya."</blockquote>
      <figcaption>Manajer cold-chain</figcaption>
     </figure>
     <figure>
      <img src="/images/testimoni-direktur-logistik.webp" alt="Direktur logistik di pusat distribusi" width={533} height={800} loading="lazy" decoding="async" />
      <blockquote>"Satu kontak untuk semua muatan campuran kami."</blockquote>
      <figcaption>Direktur logistik</figcaption>
     </figure>
     <figure>
      <img src="/images/testimoni-supervisor-gudang.webp" alt="Supervisor gudang memeriksa inventaris kargo" width={800} height={533} loading="lazy" decoding="async" />
      <blockquote>"Pembaruan cepat setiap jadwal penerimaan kami berubah."</blockquote>
      <figcaption>Supervisor gudang</figcaption>
     </figure>
    </div>
   </div>
  </section>
  <section id="faq" className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan yang sering diajukan.</h2>
     <p className="lead">Butuh jawaban sekarang?</p>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq">
     <details open>
      <summary>Apa yang perlu saya siapkan untuk minta penawaran?</summary>
      <p>Asal, tujuan, jenis barang, berat dan tanggal jemput. Tarif final dikonfirmasi setelah tim kami meninjau muatan.</p>
     </details>
     <details>
      <summary>Apakah PIM memakai armada mitra?</summary>
      <p>Ya, mitra terpilih dipakai untuk menambah rute dan kapasitas bila diperlukan.</p>
     </details>
     <details>
      <summary>Bagaimana saya memverifikasi sopir sebelum muatan diserahkan?</summary>
      <p>Cocokkan KTP sopir dengan PIN pengiriman yang kami kirim sebelum penjemputan.</p>
     </details>
     <details>
      <summary>Bisakah Anda bantu menentukan kelas LTL?</summary>
      <p>Ya. Kirim dimensi, berat dan kemasannya, dan kami bantu hitungkan.</p>
     </details>
     <details>
      <summary>Biaya tambahan apa yang mungkin berlaku?</summary>
      <p>Waktu tunggu, pemuatan dan pembongkaran khusus, serta akses terbatas bisa dikenakan biaya. Semuanya tercantum di penawaran.</p>
     </details>
    </div>
   </div>
  </section>
  <section id="quote" className="cta">
   <div className="wrap cta-in">
    <div>
     <h2>Mencari solusi pengiriman kargo yang andal?</h2>
     <p>Kami menawarkan layanan kargo yang efisien, aman, dan hemat biaya agar pengiriman Anda sampai dengan selamat dan tepat waktu. Biarkan kami mengurus kebutuhan logistik Anda dengan profesionalisme dan kepedulian. Muatan Anda, komitmen kami!</p>
     <p>Email: <a href="mailto:CS@permataindika.com">CS@permataindika.com</a></p>
    </div>
    <QuoteForm />
   </div>
  </section>
  <PopularRoutesSection lang="id" />
  <section id="guides" className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Panduan & berita</p>
    <h2>Wawasan praktis tentang pengiriman.</h2>
    <div className="grid3 posts">
     <Link href="/article-fcl-vs-lcl"><img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <h3>Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?</h3> 
      <span>Baca artikel →</span></Link><Link href="/article-cdd-vs-cdl"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <h3>Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?</h3> 
      <span>Baca artikel →</span></Link><Link href="/article-special-handling"><img src="/images/special-handling-kendaraan-emas.webp" alt="Special handling: memindahkan emas, motor dan mobil dengan aman" width={1200} height={900} loading="lazy" decoding="async" /> 
      <h3>Special handling: memindahkan emas, motor dan mobil dengan aman</h3> 
      <span>Baca artikel →</span></Link>
    </div>
    <Link className="btn" href="/news" style={{ marginTop: "36px" }}>Lihat semua panduan</Link>
   </div>
  </section>
    </>
  );
}
