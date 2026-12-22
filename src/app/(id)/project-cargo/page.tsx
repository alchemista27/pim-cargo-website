import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/project-cargo",
  title: "Project cargo untuk muatan berat dan berlebih ukuran. | PIM Cargo",
  description: "Peralatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan dari survei rute sampai bongkar.",
  lang: 'id',
  image: "/images/layanan-project-cargo-berat.webp",
  type: "website",
});

export default function ProjectCargoIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/project-cargo"},{"name":"a>","path":"/project-cargo"},{"name":"Services<","path":"/project-cargo"},{"name":"a>","path":"/project-cargo"},{"name":"Project Cargo","path":"/project-cargo"}], 'id')} />
      <JsonLd data={buildFaqSchema([{"question":"Apa yang termasuk project cargo?","answer":"Muatan yang terlalu berat atau besar untuk truk standar, seperti mesin dan peralatan."},{"question":"Apakah Anda mengurus izin?","answer":"Kami mendukung proses izin dan pengawalan. Kami akan pastikan kebutuhan rute Anda."},{"question":"Bisakah alat berat diangkut dengan low-loader?","answer":"Ya. Kami sesuaikan trailer dengan berat dan ukuran muatan."}])} />
      <JsonLd data={buildServiceSchema({ name: "Project cargo untuk muatan berat dan berlebih ukuran.", description: "Peralatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan dari survei rute sampai bongkar.", path: "/project-cargo", lang: 'id', image: "/images/layanan-project-cargo-berat.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/services">Layanan</Link> / Project Cargo</p>
     <p className="eyebrow lt">Layanan 08 · Project Cargo</p>
     <h1>Project cargo untuk muatan berat dan berlebih ukuran.</h1>
     <p className="lead">Peralatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan dari survei rute sampai bongkar.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/layanan-project-cargo-berat.webp" alt="Project cargo untuk muatan berat dan berlebih ukuran." width={1200} height={748} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Ringkasan</p>
     <h2>Muatan berat perlu rencana sebelum roda pertama berputar.</h2>
     <p className="lead">Project cargo adalah muatan yang tidak muat di truk standar. Kami survei rute, memastikan kendaraan dan izin, merencanakan pemuatan dan pengangkatan, lalu mengangkut dengan tim yang terkoordinasi.</p>
    </div>
    <div className="spec">
     <h3>Yang termasuk</h3>
     <ul>
      <li>Survei dan perencanaan rute</li>
      <li>Trailer flatbed dan low-loader</li>
      <li>Pemuatan dan pengikatan alat berat</li>
      <li>Koordinasi muatan berlebih ukuran</li>
      <li>Dukungan izin dan pengawalan bila diperlukan</li>
      <li>Bongkar dan penempatan di lokasi</li>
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
      <h4>Rute dulu</h4>
      <p>Disurvei sebelum setiap pemindahan.</p>
     </div>
     <div>
      <h4>Trailer yang tepat</h4>
      <p>Disesuaikan dengan berat dan ukuran.</p>
     </div>
     <div>
      <h4>Muatan terikat aman</h4>
      <p>Peralatan diikat dan diperiksa.</p>
     </div>
     <div>
      <h4>Satu koordinator</h4>
      <p>Satu tim bertanggung jawab atas seluruh pindahan.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/project-cargo-alat-berat.webp" alt="Project Cargo" className="banner" width={1200} height={898} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Cara kerja</p>
    <h2>Dari panggilan pertama sampai layanan berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Bagi muatan</h4>
      <p>Dimensi, berat dan tujuan.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Survei rute</h4>
      <p>Kami memeriksa jalan dan aksesnya.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Rencanakan dan konfirmasi</h4>
      <p>Trailer, izin dan jadwal disepakati.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Pindahkan dan tempatkan</h4>
      <p>Muatan diantar dan ditempatkan di lokasi.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Pertanyaan umum tentang project cargo.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Apa yang termasuk project cargo?</summary>
      <p>Muatan yang terlalu berat atau besar untuk truk standar, seperti mesin dan peralatan.</p>
     </details>
     <details>
      <summary>Apakah Anda mengurus izin?</summary>
      <p>Kami mendukung proses izin dan pengawalan. Kami akan pastikan kebutuhan rute Anda.</p>
     </details>
     <details>
      <summary>Bisakah alat berat diangkut dengan low-loader?</summary>
      <p>Ya. Kami sesuaikan trailer dengan berat dan ukuran muatan.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan lain</p>
    <h2>Jelajahi lebih banyak layanan kami.</h2>
    <div className="grid3">
     <Link className="svc" href="/special-handling-cargo"><i>09</i> 
      <h3>Special Handling Cargo</h3> 
      <p>Pengangkutan aman untuk emas, kendaraan roda dua dan roda empat, dengan penanganan hati-hati dari penjemputan sampai pengiriman.</p> 
      <em>→</em></Link><Link className="svc" href="/dump-truck-rental"><i>01</i> 
      <h3>Sewa Dump Truck</h3> 
      <p>Dump truck CDD dan CDL untuk pekerjaan tanah, angkut dan proyek konstruksi.</p> 
      <em>→</em></Link><Link className="svc" href="/box-rental"><i>02</i> 
      <h3>Sewa Box</h3> 
      <p>Truk box tertutup untuk barang berpalet dan kemasan, disewa harian, mingguan atau per proyek.</p> 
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
