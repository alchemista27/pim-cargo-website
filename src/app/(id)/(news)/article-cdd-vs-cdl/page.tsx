import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-cdd-vs-cdl",
  title: "Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda? | PIM Cargo",
  description: "Lokasi sempit atau perjalanan jauh? Volume besar atau siklus pendek? Memilih kelas dump truck yang tepat menghemat waktu dan biaya di lokasi.",
  lang: 'id',
  image: "/images/sewa-dump-truck-cdd-cdl.webp",
  type: "article",
});

export default function ArticleCddVsCdlIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-cdd-vs-cdl"},{"name":"a>","path":"/article-cdd-vs-cdl"},{"name":"News<","path":"/article-cdd-vs-cdl"},{"name":"a>","path":"/article-cdd-vs-cdl"},{"name":"Sewa Dump Truck","path":"/article-cdd-vs-cdl"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?", description: "Lokasi sempit atau perjalanan jauh? Volume besar atau siklus pendek? Memilih kelas dump truck yang tepat menghemat waktu dan biaya di lokasi.", path: "/article-cdd-vs-cdl", lang: 'id', image: "/images/sewa-dump-truck-cdd-cdl.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Sewa Dump Truck</p>
     <p className="eyebrow lt">Sewa Dump Truck</p>
     <h1>Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?</h1>
     <p className="lead">Lokasi sempit atau perjalanan jauh? Volume besar atau siklus pendek? Memilih kelas dump truck yang tepat menghemat waktu dan biaya di lokasi.</p>
    </div>
    <img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?" width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Mulai dari lokasi dan muatan Anda</a></li>
      <li><a href="#s2">Dua kelas yang kami sewakan</a></li>
      <li><a href="#s3">Yang perlu dicek sebelum memesan</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/dump-truck-rental" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Sewa Dump Truck →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Mulai dari lokasi dan muatan Anda</h2>
     <p>Dump truck yang tepat bergantung pada tiga hal: seberapa mudah truk mencapai lokasi Anda, seberapa banyak material per perjalanan, dan seberapa jauh jaraknya.</p>
     <h2 id="s2">Dua kelas yang kami sewakan</h2>
     <p>Kami menyewakan dump truck kelas CDD dan CDL. Tim kami memastikan spesifikasi setiap kelas untuk proyek Anda sebelum pemesanan, agar truk yang datang sesuai dengan lokasi Anda.</p>
     <h2 id="s3">Yang perlu dicek sebelum memesan</h2>
     <ul>
      <li>Akses lokasi dan ruang putar</li>
      <li>Jenis dan volume material per perjalanan</li>
      <li>Jarak dan jumlah perjalanan per hari</li>
      <li>Lama sewa: harian, mingguan, atau seluruh proyek</li>
     </ul>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Box Rental" data-text="box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental" href="/article-box-rental"><img src="/images/sewa-truk-box-tertutup.webp" alt="Sewa box: kapan bak tertutup adalah pilihan tepat" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Sewa Box</i>
       <h3>Sewa box: kapan bak tertutup adalah pilihan tepat</h3>
       <p>Box tertutup melindungi barang kering dan kemasan di jalan. Begini cara tahu apakah itu truk yang tepat untuk muatan Anda.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Refrigerated Rental" data-text="refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental" href="/article-refrigerated-rental"><img src="/images/sewa-truk-pendingin-reefer.webp" alt="Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang" width={1200} height={800} loading="lazy" decoding="async" /> 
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
