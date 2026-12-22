import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-box-rental",
  title: "Sewa box: kapan bak tertutup adalah pilihan tepat | PIM Cargo",
  description: "Box tertutup melindungi barang kering dan kemasan di jalan. Begini cara tahu apakah itu truk yang tepat untuk muatan Anda.",
  lang: 'id',
  image: "/images/sewa-truk-box-tertutup.webp",
  type: "article",
});

export default function ArticleBoxRentalIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-box-rental"},{"name":"a>","path":"/article-box-rental"},{"name":"News<","path":"/article-box-rental"},{"name":"a>","path":"/article-box-rental"},{"name":"Sewa Box","path":"/article-box-rental"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Sewa box: kapan bak tertutup adalah pilihan tepat", description: "Box tertutup melindungi barang kering dan kemasan di jalan. Begini cara tahu apakah itu truk yang tepat untuk muatan Anda.", path: "/article-box-rental", lang: 'id', image: "/images/sewa-truk-box-tertutup.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Sewa Box</p>
     <p className="eyebrow lt">Sewa Box</p>
     <h1>Sewa box: kapan bak tertutup adalah pilihan tepat</h1>
     <p className="lead">Box tertutup melindungi barang kering dan kemasan di jalan. Begini cara tahu apakah itu truk yang tepat untuk muatan Anda.</p>
    </div>
    <img src="/images/sewa-truk-box-tertutup.webp" alt="Sewa box: kapan bak tertutup adalah pilihan tepat" width={1200} height={900} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Kapan box tertutup tepat</a></li>
      <li><a href="#s2">Memilih ukuran box</a></li>
      <li><a href="#s3">Sebelum menyewa</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/box-rental" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Sewa Box →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Kapan box tertutup tepat</h2>
     <p>Truk box non-refrigerated melindungi palet dan kemasan dari hujan, debu dan kerusakan saat ditangani. Ini pilihan sehari-hari untuk barang kering.</p>
     <h2 id="s2">Memilih ukuran box</h2>
     <ul>
      <li>Hitung palet dan tinggi tumpukan dulu</li>
      <li>Cek lebar pintu untuk pemuatan</li>
      <li>Rencanakan jumlah perjalanan sesuai volume</li>
      <li>Konfirmasi lama sewa</li>
     </ul>
     <h2 id="s3">Sebelum menyewa</h2>
     <p>Beri tahu kami apa yang akan dipindahkan dan kapan. Kami akan konfirmasi truk dan tarif secara tertulis sebelum Anda memesan.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Refrigerated Rental" data-text="refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental" href="/article-refrigerated-rental"><img src="/images/sewa-truk-pendingin-reefer.webp" alt="Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Sewa Refrigerated</i>
       <h3>Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang</h3>
       <p>Untuk makanan, obat dan barang sensitif lainnya, catatan suhu adalah bukti bahwa muatan tetap dalam rentang.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Relocation Service" data-text="office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service" href="/article-office-relocation"><img src="/images/jasa-relokasi-kantor.webp" alt="Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja" width={800} height={1200} loading="lazy" decoding="async" /> 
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
