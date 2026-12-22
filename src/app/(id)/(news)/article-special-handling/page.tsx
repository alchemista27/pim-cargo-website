import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-special-handling",
  title: "Special handling: memindahkan emas, motor dan mobil dengan aman | PIM Cargo",
  description: "Emas, motor dan mobil masing-masing butuh perlakuan berbeda. Begini cara kami mengamankannya dari penjemputan sampai serah terima.",
  lang: 'id',
  image: "/images/special-handling-kendaraan-emas.webp",
  type: "article",
});

export default function ArticleSpecialHandlingIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-special-handling"},{"name":"a>","path":"/article-special-handling"},{"name":"News<","path":"/article-special-handling"},{"name":"a>","path":"/article-special-handling"},{"name":"Special Handling Cargo","path":"/article-special-handling"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Special handling: memindahkan emas, motor dan mobil dengan aman", description: "Emas, motor dan mobil masing-masing butuh perlakuan berbeda. Begini cara kami mengamankannya dari penjemputan sampai serah terima.", path: "/article-special-handling", lang: 'id', image: "/images/special-handling-kendaraan-emas.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Special Handling Cargo</p>
     <p className="eyebrow lt">Special Handling Cargo</p>
     <h1>Special handling: memindahkan emas, motor dan mobil dengan aman</h1>
     <p className="lead">Emas, motor dan mobil masing-masing butuh perlakuan berbeda. Begini cara kami mengamankannya dari penjemputan sampai serah terima.</p>
    </div>
    <img src="/images/special-handling-kendaraan-emas.webp" alt="Special handling: memindahkan emas, motor dan mobil dengan aman" width={1200} height={900} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Tiga jenis kargo khusus</a></li>
      <li><a href="#s2">Mengikat kendaraan untuk perjalanan</a></li>
      <li><a href="#s3">Menyepakati keamanan sebelum penjemputan</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/special-handling-cargo" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Special Handling Cargo →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Tiga jenis kargo khusus</h2>
     <ul>
      <li>Barang bernilai tinggi seperti emas, dengan keamanan yang disepakati</li>
      <li>Kendaraan roda dua seperti motor dan skuter</li>
      <li>Kendaraan roda empat seperti mobil dan kendaraan kecil</li>
     </ul>
     <h2 id="s2">Mengikat kendaraan untuk perjalanan</h2>
     <p>Motor dan mobil diikat, dilindungi dan diperiksa sebelum dan sesudah pemuatan, agar tiba seperti saat berangkat.</p>
     <h2 id="s3">Menyepakati keamanan sebelum penjemputan</h2>
     <p>Untuk emas dan barang bernilai tinggi lainnya, kami sepakati penanganan, pengaturan keamanan, dokumen dan serah terima dengan Anda sebelum truk berangkat.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Cargo" data-text="fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo" href="/article-fcl-vs-lcl"><img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?" width={1200} height={800} loading="lazy" decoding="async" /> 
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
      </div></Link><Link className="scard item" data-cat="Dump Truck Rental" data-text="cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental" href="/article-cdd-vs-cdl"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Sewa Dump Truck</i>
       <h3>Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?</h3>
       <p>Lokasi sempit atau perjalanan jauh? Volume besar atau siklus pendek? Memilih kelas dump truck yang tepat menghemat waktu dan biaya di lokasi.</p>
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
