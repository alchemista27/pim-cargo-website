import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-project-cargo",
  title: "Project cargo: merencanakan pemindahan alat berat | PIM Cargo",
  description: "Alat berat tidak muat di truk standar. Survei rute, pemilihan trailer dan satu koordinator membuat perbedaan.",
  lang: 'id',
  image: "/images/project-cargo-alat-berat.webp",
  type: "article",
});

export default function ArticleProjectCargoIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-project-cargo"},{"name":"a>","path":"/article-project-cargo"},{"name":"News<","path":"/article-project-cargo"},{"name":"a>","path":"/article-project-cargo"},{"name":"Project Cargo","path":"/article-project-cargo"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Project cargo: merencanakan pemindahan alat berat", description: "Alat berat tidak muat di truk standar. Survei rute, pemilihan trailer dan satu koordinator membuat perbedaan.", path: "/article-project-cargo", lang: 'id', image: "/images/project-cargo-alat-berat.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Project Cargo</p>
     <p className="eyebrow lt">Project Cargo</p>
     <h1>Project cargo: merencanakan pemindahan alat berat</h1>
     <p className="lead">Alat berat tidak muat di truk standar. Survei rute, pemilihan trailer dan satu koordinator membuat perbedaan.</p>
    </div>
    <img src="/images/project-cargo-alat-berat.webp" alt="Project cargo: merencanakan pemindahan alat berat" width={1200} height={898} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Apa yang membuat muatan menjadi proyek</a></li>
      <li><a href="#s2">Yang kami rencanakan sebelum pindahan</a></li>
      <li><a href="#s3">Satu koordinator untuk seluruh pindahan</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/project-cargo" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Project Cargo →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Apa yang membuat muatan menjadi proyek</h2>
     <p>Muatan proyek adalah muatan yang tidak muat di truk standar: mesin berat, peralatan atau suku cadang berukuran besar. Muatan ini butuh survei rute dan rencana sebelum pindah.</p>
     <h2 id="s2">Yang kami rencanakan sebelum pindahan</h2>
     <ul>
      <li>Berat dan dimensi muatan</li>
      <li>Rute, jembatan dan titik akses</li>
      <li>Jenis trailer: flatbed atau low-loader</li>
      <li>Metode pengikatan dan pengangkatan</li>
      <li>Kebutuhan izin dan pengawalan</li>
     </ul>
     <h2 id="s3">Satu koordinator untuk seluruh pindahan</h2>
     <p>Satu koordinator menjaga survei, trailer, jadwal dan pembongkaran tetap selaras, sehingga pemindahan tidak terhenti oleh kejutan di jalan.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Special Handling Cargo" data-text="special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo" href="/article-special-handling"><img src="/images/special-handling-kendaraan-emas.webp" alt="Special handling: memindahkan emas, motor dan mobil dengan aman" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Special Handling Cargo</i>
       <h3>Special handling: memindahkan emas, motor dan mobil dengan aman</h3>
       <p>Emas, motor dan mobil masing-masing butuh perlakuan berbeda. Begini cara kami mengamankannya dari penjemputan sampai serah terima.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Cargo" data-text="fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo" href="/article-fcl-vs-lcl"><img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Kargo</i>
       <h3>Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?</h3>
       <p>Kontainer penuh atau bersama? Seberapa banyak yang Anda kirim, seberapa cepat harus tiba, dan seberapa besar kendali yang Anda mau, itu yang menentukan.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Cargo" data-text="real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo" href="/article-cargo-tracking"><img src="/images/pelacakan-kargo-real-time.webp" alt="Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Kargo</i>
       <h3>Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu</h3>
       <p>Pengiriman terlambat jarang jadi masalah utamanya. Yang jadi masalah adalah tidak tahu. Inilah isi pelacakan yang baik.</p>
       <span>Baca artikel →</span>
      </div></Link>
    </div>
    <Link className="btn" href="/news" style={{ marginTop: "36px" }}>Kembali ke semua artikel</Link>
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
