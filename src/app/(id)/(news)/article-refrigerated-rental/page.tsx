import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-refrigerated-rental",
  title: "Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang | PIM Cargo",
  description: "Untuk makanan, obat dan barang sensitif lainnya, catatan suhu adalah bukti bahwa muatan tetap dalam rentang.",
  lang: 'id',
  image: "/images/sewa-truk-pendingin-reefer.webp",
  type: "article",
});

export default function ArticleRefrigeratedRentalIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-refrigerated-rental"},{"name":"a>","path":"/article-refrigerated-rental"},{"name":"News<","path":"/article-refrigerated-rental"},{"name":"a>","path":"/article-refrigerated-rental"},{"name":"Sewa Refrigerated","path":"/article-refrigerated-rental"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang", description: "Untuk makanan, obat dan barang sensitif lainnya, catatan suhu adalah bukti bahwa muatan tetap dalam rentang.", path: "/article-refrigerated-rental", lang: 'id', image: "/images/sewa-truk-pendingin-reefer.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Sewa Refrigerated</p>
     <p className="eyebrow lt">Sewa Refrigerated</p>
     <h1>Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang</h1>
     <p className="lead">Untuk makanan, obat dan barang sensitif lainnya, catatan suhu adalah bukti bahwa muatan tetap dalam rentang.</p>
    </div>
    <img src="/images/sewa-truk-pendingin-reefer.webp" alt="Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang" width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Isi catatan suhu</a></li>
      <li><a href="#s2">Refrigerated atau non-refrigerated?</a></li>
      <li><a href="#s3">Yang perlu dikonfirmasi sebelum menyewa</a></li>
      <li><a href="#s4">Mengapa catatan penting bagi penerima Anda</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/refrigerated-rental" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Sewa Refrigerated →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Isi catatan suhu</h2>
     <p>Catatan suhu menunjukkan bagaimana muatan dijaga selama pengangkutan: suhu setel, bacaan sepanjang rute, dan momen ketika suhu keluar dari rentang.</p>
     <h2 id="s2">Refrigerated atau non-refrigerated?</h2>
     <p>Truk box non-refrigerated cukup untuk barang berpalet dan kemasan yang tidak perlu kontrol suhu. Pilih truk box refrigerated saat barang harus tetap dalam rentang tertentu dari muat sampai antar.</p>
     <h2 id="s3">Yang perlu dikonfirmasi sebelum menyewa</h2>
     <ul>
      <li>Suhu setel yang Anda butuhkan, sebelum pemuatan</li>
      <li>Lama sewa dan titik jemput</li>
      <li>Apakah Anda butuh sopir bersama truk</li>
      <li>Bagaimana data suhu dibagikan selama perjalanan</li>
     </ul>
     <h2 id="s4">Mengapa catatan penting bagi penerima Anda</h2>
     <p>Untuk makanan, obat atau barang sensitif lainnya, catatan ini adalah bukti yang dibutuhkan penerima untuk menunjukkan muatan tetap dalam rentang yang disepakati.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Relocation Service" data-text="office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service" href="/article-office-relocation"><img src="/images/jasa-relokasi-kantor.webp" alt="Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja" width={800} height={1200} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Layanan Relokasi</i>
       <h3>Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja</h3>
       <p>Relokasi yang baik dimulai berminggu-minggu sebelum truk datang: survei, label yang jelas, dan rencana untuk setiap departemen.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Warehouse Service" data-text="warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service" href="/article-warehouse-storage"><img src="/images/penyimpanan-stok-gudang.webp" alt="Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Layanan Gudang</i>
       <h3>Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan</h3>
       <p>Saat barang mudah ditemukan, pesanan keluar tepat waktu dan lebih sedikit kesalahan sampai ke pelanggan Anda.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Lubricant Sales Agent" data-text="choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent" href="/article-lubricant"><img src="/images/agen-pelumas-armada-truk.webp" alt="Memilih pelumas yang tepat untuk armada dump truck Anda" width={1200} height={801} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Agen Penjualan Pelumas</i>
       <h3>Memilih pelumas yang tepat untuk armada dump truck Anda</h3>
       <p>Setiap bagian dump truck memakai cairan yang berbeda. Produk mesin, hidrolik, gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja.</p>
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
