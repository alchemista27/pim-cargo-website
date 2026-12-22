import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-fcl-vs-lcl",
  title: "Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda? | PIM Cargo",
  description: "Kontainer penuh atau bersama? Seberapa banyak yang Anda kirim, seberapa cepat harus tiba, dan seberapa besar kendali yang Anda mau, itu yang menentukan.",
  lang: 'id',
  image: "/images/pengiriman-kargo-fcl-lcl.webp",
  type: "article",
});

export default function ArticleFclVsLclIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-fcl-vs-lcl"},{"name":"a>","path":"/article-fcl-vs-lcl"},{"name":"News<","path":"/article-fcl-vs-lcl"},{"name":"a>","path":"/article-fcl-vs-lcl"},{"name":"Kargo","path":"/article-fcl-vs-lcl"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?", description: "Kontainer penuh atau bersama? Seberapa banyak yang Anda kirim, seberapa cepat harus tiba, dan seberapa besar kendali yang Anda mau, itu yang menentukan.", path: "/article-fcl-vs-lcl", lang: 'id', image: "/images/pengiriman-kargo-fcl-lcl.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Kargo</p>
     <p className="eyebrow lt">Kargo</p>
     <h1>Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?</h1>
     <p className="lead">Kontainer penuh atau bersama? Seberapa banyak yang Anda kirim, seberapa cepat harus tiba, dan seberapa besar kendali yang Anda mau, itu yang menentukan.</p>
    </div>
    <img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?" width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Arti kedua istilah ini</a></li>
      <li><a href="#s2">FCL dan LCL berdampingan</a></li>
      <li><a href="#s3">Cara memutuskan</a></li>
      <li><a href="#s4">Di mana posisi jalur darat</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/cargo" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Layanan Kargo →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Arti kedua istilah ini</h2>
     <p>FCL adalah singkatan dari full container load. Anda membayar satu kontainer penuh dan itu sepenuhnya milik Anda: barang masuk, kontainer disegel, lalu langsung menuju tujuan.</p>
     <p>LCL adalah singkatan dari less than container load. Muatan Anda berbagi kontainer dengan barang dari pengirim lain. Muatan digabung di asal, dipisah di tujuan, dan Anda membayar sesuai ruang yang dipakai.</p>
     <h2 id="s2">FCL dan LCL berdampingan</h2>
     <div className="tblw">
      <table className="tbl">
       <thead>
        <tr>
         <th></th>
         <th>FCL (satu kontainer penuh)</th>
         <th>LCL (kontainer bersama)</th>
        </tr>
       </thead>
       <tbody>
        <tr>
         <th>Cocok untuk</th>
         <td>Volume besar dan stabil</td>
         <td>Volume kecil atau tidak tetap</td>
        </tr>
        <tr>
         <th>Dasar biaya</th>
         <td>Satu kontainer penuh, berapa pun isinya</td>
         <td>Ruang atau berat yang dipakai muatan Anda</td>
        </tr>
        <tr>
         <th>Waktu tempuh</th>
         <td>Biasanya lebih cepat, tanpa berhenti untuk konsolidasi</td>
         <td>Sering lebih lambat, karena muatan menunggu digabung dan dipisah</td>
        </tr>
        <tr>
         <th>Penanganan</th>
         <td>Dimuat dan disegel sekali</td>
         <td>Ditangani lebih banyak kali di terminal</td>
        </tr>
        <tr>
         <th>Kendali</th>
         <td>Anda menentukan cara kontainer dimuat dan disegel</td>
         <td>Kendali lebih kecil atas ruang bersama</td>
        </tr>
        <tr>
         <th>Risiko kerusakan</th>
         <td>Lebih rendah, karena kontainer tidak dibuka di jalan</td>
         <td>Lebih tinggi, sehingga pengemasan dan pelabelan makin penting</td>
        </tr>
       </tbody>
      </table>
     </div>
     <h2 id="s3">Cara memutuskan</h2>
     <p>Mulai dari jumlah muatan Anda. Saat muatan memenuhi sebagian besar kontainer, FCL biasanya lebih murah per unit. Saat hanya mengisi sebagian, LCL biasanya lebih hemat.</p>
     <p>Lalu lihat waktunya. Jika barang dibutuhkan pada tanggal tertentu, FCL menghindari waktu tunggu karena konsolidasi.</p>
     <ul>
      <li>Selalu kirim hampir satu kontainer penuh? Pilih FCL.</li>
      <li>Kirim sebagian kontainer secara tidak rutin? Pilih LCL.</li>
      <li>Barang mendesak atau mudah pecah? Pilih FCL.</li>
     </ul>
     <h2 id="s4">Di mana posisi jalur darat</h2>
     <p>Setiap perjalanan kontainer dimulai atau diakhiri dengan truk: dari gudang Anda ke pelabuhan atau depo, dan dari pelabuhan ke alamat tujuan.</p>
     <p>Jalur darat itulah tempat PIM bekerja. Truk box dan flatbed kami menangani penjemputan dan pengantaran, setiap penjemputan diverifikasi dengan PIN pengiriman dan pembaruan status di setiap tahap.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Cargo" data-text="real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo" href="/article-cargo-tracking"><img src="/images/pelacakan-kargo-real-time.webp" alt="Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu" width={1200} height={900} loading="lazy" decoding="async" /> 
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
      </div></Link><Link className="scard item" data-cat="Box Rental" data-text="box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental" href="/article-box-rental"><img src="/images/sewa-truk-box-tertutup.webp" alt="Sewa box: kapan bak tertutup adalah pilihan tepat" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Sewa Box</i>
       <h3>Sewa box: kapan bak tertutup adalah pilihan tepat</h3>
       <p>Box tertutup melindungi barang kering dan kemasan di jalan. Begini cara tahu apakah itu truk yang tepat untuk muatan Anda.</p>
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
