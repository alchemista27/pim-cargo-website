import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-warehouse-storage",
  title: "Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan | PIM Cargo",
  description: "Saat barang mudah ditemukan, pesanan keluar tepat waktu dan lebih sedikit kesalahan sampai ke pelanggan Anda.",
  lang: 'id',
  image: "/images/penyimpanan-stok-gudang.webp",
  type: "article",
});

export default function ArticleWarehouseStorageIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-warehouse-storage"},{"name":"a>","path":"/article-warehouse-storage"},{"name":"News<","path":"/article-warehouse-storage"},{"name":"a>","path":"/article-warehouse-storage"},{"name":"Layanan Gudang","path":"/article-warehouse-storage"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan", description: "Saat barang mudah ditemukan, pesanan keluar tepat waktu dan lebih sedikit kesalahan sampai ke pelanggan Anda.", path: "/article-warehouse-storage", lang: 'id', image: "/images/penyimpanan-stok-gudang.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Layanan Gudang</p>
     <p className="eyebrow lt">Layanan Gudang</p>
     <h1>Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan</h1>
     <p className="lead">Saat barang mudah ditemukan, pesanan keluar tepat waktu dan lebih sedikit kesalahan sampai ke pelanggan Anda.</p>
    </div>
    <img src="/images/penyimpanan-stok-gudang.webp" alt="Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan" width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Mengapa penyimpanan tertata menghemat waktu</a></li>
      <li><a href="#s2">Yang perlu dicari dari mitra penyimpanan</a></li>
      <li><a href="#s3">Menghubungkan penyimpanan dengan pengiriman</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/warehouse-service" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Layanan Gudang →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Mengapa penyimpanan tertata menghemat waktu</h2>
     <p>Saat barang mudah ditemukan, pesanan keluar tepat waktu dan lebih sedikit kesalahan sampai ke pelanggan Anda.</p>
     <h2 id="s2">Yang perlu dicari dari mitra penyimpanan</h2>
     <ul>
      <li>Rak dan lokasi palet yang jelas</li>
      <li>Catatan stok yang bisa Anda periksa</li>
      <li>Periode penyimpanan fleksibel</li>
      <li>Mudah terhubung dengan pengiriman keluar</li>
     </ul>
     <h2 id="s3">Menghubungkan penyimpanan dengan pengiriman</h2>
     <p>Penyimpanan paling baik bila direncanakan bersama transportasi. Truk kami bisa menjemput dan mengantar dari gudang, sehingga stok bergerak sesuai jadwal yang sama.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Lubricant Sales Agent" data-text="choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent" href="/article-lubricant"><img src="/images/agen-pelumas-armada-truk.webp" alt="Memilih pelumas yang tepat untuk armada dump truck Anda" width={1200} height={801} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Agen Penjualan Pelumas</i>
       <h3>Memilih pelumas yang tepat untuk armada dump truck Anda</h3>
       <p>Setiap bagian dump truck memakai cairan yang berbeda. Produk mesin, hidrolik, gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Project Cargo" data-text="project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo" href="/article-project-cargo"><img src="/images/project-cargo-alat-berat.webp" alt="Project cargo: merencanakan pemindahan alat berat" width={1200} height={898} loading="lazy" decoding="async" /> 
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
