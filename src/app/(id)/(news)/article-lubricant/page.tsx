import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-lubricant",
  title: "Memilih pelumas yang tepat untuk armada dump truck Anda | PIM Cargo",
  description: "Setiap bagian dump truck memakai cairan yang berbeda. Produk mesin, hidrolik, gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja.",
  lang: 'id',
  image: "/images/agen-pelumas-armada-truk.webp",
  type: "article",
});

export default function ArticleLubricantIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-lubricant"},{"name":"a>","path":"/article-lubricant"},{"name":"News<","path":"/article-lubricant"},{"name":"a>","path":"/article-lubricant"},{"name":"Agen Penjualan Pelumas","path":"/article-lubricant"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Memilih pelumas yang tepat untuk armada dump truck Anda", description: "Setiap bagian dump truck memakai cairan yang berbeda. Produk mesin, hidrolik, gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja.", path: "/article-lubricant", lang: 'id', image: "/images/agen-pelumas-armada-truk.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Agen Penjualan Pelumas</p>
     <p className="eyebrow lt">Agen Penjualan Pelumas</p>
     <h1>Memilih pelumas yang tepat untuk armada dump truck Anda</h1>
     <p className="lead">Setiap bagian dump truck memakai cairan yang berbeda. Produk mesin, hidrolik, gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja.</p>
    </div>
    <img src="/images/agen-pelumas-armada-truk.webp" alt="Memilih pelumas yang tepat untuk armada dump truck Anda" width={1200} height={801} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Mengapa oli yang tepat penting</a></li>
      <li><a href="#s2">Yang dibutuhkan armada</a></li>
      <li><a href="#s3">Beli per drum atau curah, sesuai jadwal</a></li>
      <li><a href="#s4">Beri tahu kami armada Anda</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/lubricant-sales-agent" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Agen Pelumas →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Mengapa oli yang tepat penting</h2>
     <p>Setiap bagian dump truck memakai cairan berbeda. Oli mesin, oli hidrolik, oli gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja, setiap hari.</p>
     <h2 id="s2">Yang dibutuhkan armada</h2>
     <ul>
      <li>Oli mesin untuk mesin dump truck diesel</li>
      <li>Oli hidrolik untuk sistem tipper dan hoist</li>
      <li>Cairan gardan dan transmisi</li>
      <li>Gemuk untuk sasis dan titik putar</li>
     </ul>
     <h2 id="s3">Beli per drum atau curah, sesuai jadwal</h2>
     <p>Kami pasok per drum dan curah, dan bisa mengatur pemesanan ulang terjadwal agar armada Anda tidak pernah kehabisan.</p>
     <h2 id="s4">Beri tahu kami armada Anda</h2>
     <p>Beri tahu kami model truk dan oli yang Anda pakai sekarang. Kami akan merekomendasikan produk yang cocok dan mengonfirmasi pilihannya sebelum Anda memesan.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Project Cargo" data-text="project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo" href="/article-project-cargo"><img src="/images/project-cargo-alat-berat.webp" alt="Project cargo: merencanakan pemindahan alat berat" width={1200} height={898} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Project Cargo</i>
       <h3>Project cargo: merencanakan pemindahan alat berat</h3>
       <p>Alat berat tidak muat di truk standar. Survei rute, pemilihan trailer dan satu koordinator membuat perbedaan.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Special Handling Cargo" data-text="special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo" href="/article-special-handling"><img src="/images/special-handling-kendaraan-emas.webp" alt="Special handling: memindahkan emas, motor dan mobil dengan aman" width={1200} height={900} loading="lazy" decoding="async" /> 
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
