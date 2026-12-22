import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { NewsCatalog, type NewsArticleItem } from '@/components/NewsCatalog';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/news",
  title: "Wawasan pengiriman dari jalan, pelabuhan dan gudang. | PIM Cargo",
  description: "Panduan praktis tentang kargo, sewa, relokasi, pergudangan, penanganan khusus dan pelumas, ditulis oleh orang yang menjalankan truk kami setiap hari.",
  lang: 'id',
  image: "/images/armada-truk-jalan-tol-pim.webp",
  type: "website",
});

const NEWS_ITEMS: NewsArticleItem[] = [
  {
    "featured": false,
    "href": "/article-cdd-vs-cdl",
    "cat": "Dump Truck Rental",
    "searchText": "cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental sewa dump truck cdd atau cdl: kelas mana yang cocok untuk proyek anda? lokasi sempit atau perjalanan jauh? volume besar atau siklus pendek? memilih kelas dump truck yang tepat menghemat waktu dan biaya di lokasi.",
    "imgSrc": "/images/sewa-dump-truck-cdd-cdl.webp",
    "imgAlt": "Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Sewa Dump Truck",
    "title": "Sewa dump truck CDD atau CDL: kelas mana yang cocok untuk proyek Anda?",
    "excerpt": "Lokasi sempit atau perjalanan jauh? Volume besar atau siklus pendek? Memilih kelas dump truck yang tepat menghemat waktu dan biaya di lokasi."
  },
  {
    "featured": false,
    "href": "/article-box-rental",
    "cat": "Box Rental",
    "searchText": "box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental sewa box: kapan bak tertutup adalah pilihan tepat box tertutup melindungi barang kering dan kemasan di jalan. begini cara tahu apakah itu truk yang tepat untuk muatan anda.",
    "imgSrc": "/images/sewa-truk-box-tertutup.webp",
    "imgAlt": "Sewa box: kapan bak tertutup adalah pilihan tepat",
    "imgWidth": 1200,
    "imgHeight": 900,
    "meta": "Sewa Box",
    "title": "Sewa box: kapan bak tertutup adalah pilihan tepat",
    "excerpt": "Box tertutup melindungi barang kering dan kemasan di jalan. Begini cara tahu apakah itu truk yang tepat untuk muatan Anda."
  },
  {
    "featured": false,
    "href": "/article-refrigerated-rental",
    "cat": "Refrigerated Rental",
    "searchText": "refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang untuk makanan, obat dan barang sensitif lainnya, catatan suhu adalah bukti bahwa muatan tetap dalam rentang.",
    "imgSrc": "/images/sewa-truk-pendingin-reefer.webp",
    "imgAlt": "Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Sewa Refrigerated",
    "title": "Sewa truk box refrigerated: menjaga muatan sensitif suhu tetap dalam rentang",
    "excerpt": "Untuk makanan, obat dan barang sensitif lainnya, catatan suhu adalah bukti bahwa muatan tetap dalam rentang."
  },
  {
    "featured": false,
    "href": "/article-office-relocation",
    "cat": "Relocation Service",
    "searchText": "office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja relokasi yang baik dimulai berminggu-minggu sebelum truk datang: survei, label yang jelas, dan rencana untuk setiap departemen.",
    "imgSrc": "/images/jasa-relokasi-kantor.webp",
    "imgAlt": "Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja",
    "imgWidth": 800,
    "imgHeight": 1200,
    "meta": "Layanan Relokasi",
    "title": "Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja",
    "excerpt": "Relokasi yang baik dimulai berminggu-minggu sebelum truk datang: survei, label yang jelas, dan rencana untuk setiap departemen."
  },
  {
    "featured": false,
    "href": "/article-warehouse-storage",
    "cat": "Warehouse Service",
    "searchText": "warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service penyimpanan gudang: menjaga stok tertata dan mudah ditemukan saat barang mudah ditemukan, pesanan keluar tepat waktu dan lebih sedikit kesalahan sampai ke pelanggan anda.",
    "imgSrc": "/images/penyimpanan-stok-gudang.webp",
    "imgAlt": "Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Layanan Gudang",
    "title": "Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan",
    "excerpt": "Saat barang mudah ditemukan, pesanan keluar tepat waktu dan lebih sedikit kesalahan sampai ke pelanggan Anda."
  },
  {
    "featured": false,
    "href": "/article-lubricant",
    "cat": "Lubricant Sales Agent",
    "searchText": "choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent memilih pelumas yang tepat untuk armada dump truck anda setiap bagian dump truck memakai cairan yang berbeda. produk mesin, hidrolik, gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja.",
    "imgSrc": "/images/agen-pelumas-armada-truk.webp",
    "imgAlt": "Memilih pelumas yang tepat untuk armada dump truck Anda",
    "imgWidth": 1200,
    "imgHeight": 801,
    "meta": "Agen Penjualan Pelumas",
    "title": "Memilih pelumas yang tepat untuk armada dump truck Anda",
    "excerpt": "Setiap bagian dump truck memakai cairan yang berbeda. Produk mesin, hidrolik, gardan dan gemuk yang tepat melindungi bagian yang paling berat bekerja."
  },
  {
    "featured": false,
    "href": "/article-fcl-vs-lcl",
    "cat": "Cargo",
    "searchText": "fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo pengiriman fcl vs lcl: pilihan mana yang cocok untuk muatan anda? kontainer penuh atau bersama? seberapa banyak yang anda kirim, seberapa cepat harus tiba, dan seberapa besar kendali yang anda mau, itu yang menentukan.",
    "imgSrc": "/images/pengiriman-kargo-fcl-lcl.webp",
    "imgAlt": "Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Kargo",
    "title": "Pengiriman FCL vs LCL: pilihan mana yang cocok untuk muatan Anda?",
    "excerpt": "Kontainer penuh atau bersama? Seberapa banyak yang Anda kirim, seberapa cepat harus tiba, dan seberapa besar kendali yang Anda mau, itu yang menentukan."
  },
  {
    "featured": false,
    "href": "/article-cargo-tracking",
    "cat": "Cargo",
    "searchText": "real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo pelacakan kargo real-time: cara menjaga pengiriman tepat waktu pengiriman terlambat jarang jadi masalah utamanya. yang jadi masalah adalah tidak tahu. inilah isi pelacakan yang baik.",
    "imgSrc": "/images/pelacakan-kargo-real-time.webp",
    "imgAlt": "Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu",
    "imgWidth": 1200,
    "imgHeight": 900,
    "meta": "Kargo",
    "title": "Pelacakan kargo real-time: cara menjaga pengiriman tepat waktu",
    "excerpt": "Pengiriman terlambat jarang jadi masalah utamanya. Yang jadi masalah adalah tidak tahu. Inilah isi pelacakan yang baik."
  },
  {
    "featured": false,
    "href": "/article-project-cargo",
    "cat": "Project Cargo",
    "searchText": "project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo project cargo: merencanakan pemindahan alat berat alat berat tidak muat di truk standar. survei rute, pemilihan trailer dan satu koordinator membuat perbedaan.",
    "imgSrc": "/images/project-cargo-alat-berat.webp",
    "imgAlt": "Project cargo: merencanakan pemindahan alat berat",
    "imgWidth": 1200,
    "imgHeight": 898,
    "meta": "Project Cargo",
    "title": "Project cargo: merencanakan pemindahan alat berat",
    "excerpt": "Alat berat tidak muat di truk standar. Survei rute, pemilihan trailer dan satu koordinator membuat perbedaan."
  },
  {
    "featured": false,
    "href": "/article-special-handling",
    "cat": "Special Handling Cargo",
    "searchText": "special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo special handling: memindahkan emas, motor dan mobil dengan aman emas, motor dan mobil masing-masing butuh perlakuan berbeda. begini cara kami mengamankannya dari penjemputan sampai serah terima.",
    "imgSrc": "/images/special-handling-kendaraan-emas.webp",
    "imgAlt": "Special handling: memindahkan emas, motor dan mobil dengan aman",
    "imgWidth": 1200,
    "imgHeight": 900,
    "meta": "Special Handling Cargo",
    "title": "Special handling: memindahkan emas, motor dan mobil dengan aman",
    "excerpt": "Emas, motor dan mobil masing-masing butuh perlakuan berbeda. Begini cara kami mengamankannya dari penjemputan sampai serah terima."
  }
];

export default function NewsIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/news"},{"name":"a>","path":"/news"},{"name":"Berita","path":"/news"}], 'id')} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / Berita</p>
     <p className="eyebrow lt">Berita & wawasan</p>
     <h1>Wawasan pengiriman dari jalan, pelabuhan dan gudang.</h1>
     <p className="lead">Panduan praktis tentang kargo, sewa, relokasi, pergudangan, penanganan khusus dan pelumas, ditulis oleh orang yang menjalankan truk kami setiap hari.</p>
    </div>
    <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Wawasan pengiriman dari jalan, pelabuhan dan gudang." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <NewsCatalog items={NEWS_ITEMS} />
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
