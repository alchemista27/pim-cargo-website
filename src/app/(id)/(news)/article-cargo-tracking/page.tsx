import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-cargo-tracking",
  title: "Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu | PIM Cargo",
  description: "Pengiriman terlambat jarang jadi masalah utamanya. Yang jadi masalah adalah tidak tahu. Inilah isi pelacakan yang baik.",
  lang: 'id',
  image: "/images/pelacakan-kargo-real-time.webp",
  type: "article",
});

export default function ArticleCargoTrackingIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-cargo-tracking"},{"name":"a>","path":"/article-cargo-tracking"},{"name":"News<","path":"/article-cargo-tracking"},{"name":"a>","path":"/article-cargo-tracking"},{"name":"Kargo","path":"/article-cargo-tracking"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu", description: "Pengiriman terlambat jarang jadi masalah utamanya. Yang jadi masalah adalah tidak tahu. Inilah isi pelacakan yang baik.", path: "/article-cargo-tracking", lang: 'id', image: "/images/pelacakan-kargo-real-time.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Kargo</p>
     <p className="eyebrow lt">Kargo</p>
     <h1>Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu</h1>
     <p className="lead">Pengiriman terlambat jarang jadi masalah utamanya. Yang jadi masalah adalah tidak tahu. Inilah isi pelacakan yang baik.</p>
    </div>
    <img src="/images/pelacakan-kargo-real-time.webp" alt="Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu" width={1200} height={900} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Mengapa waktu perlu terlihat</a></li>
      <li><a href="#s2">Isi pembaruan yang baik</a></li>
      <li><a href="#s3">Cara PIM menjaga Anda tetap terinformasi</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/cargo" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Layanan Kargo →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Mengapa waktu perlu terlihat</h2>
     <p>Pengiriman terlambat jarang jadi masalah utamanya. Pelacakan real-time mengubah kejutan menjadi rencana yang bisa Anda tindak lanjuti.</p>
     <h2 id="s2">Isi pembaruan yang baik</h2>
     <ul>
      <li>Tahap saat ini: sudah dijemput, dalam perjalanan, atau sedang diantar</li>
      <li>ETA baru saat rencana berubah</li>
      <li>Alasan keterlambatan, dengan bahasa sederhana</li>
      <li>Bukti pengiriman, ditandatangani saat muatan tiba</li>
     </ul>
     <h2 id="s3">Cara PIM menjaga Anda tetap terinformasi</h2>
     <p>Setiap pengiriman kargo PIM punya satu koordinator dan pembaruan status di setiap tahap. Jika cuaca atau lalu lintas mengubah rencana, kami kabari lebih dulu dan bagikan ETA baru.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Dump Truck Rental" data-text="cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental" href="/article-cdd-vs-cdl"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Sewa Dump Truck</i>
       <h3>Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?</h3>
       <p>Lokasi sempit atau perjalanan jauh? Volume besar atau siklus pendek? Memilih kelas dump truck yang tepat menghemat waktu dan biaya di lokasi.</p>
       <span>Baca artikel →</span>
      </div></Link><Link className="scard item" data-cat="Box Rental" data-text="box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental" href="/article-box-rental"><img src="/images/sewa-truk-box-tertutup.webp" alt="Sewa box: kapan bak tertutup adalah pilihan tepat" width={1200} height={900} loading="lazy" decoding="async" /> 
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
