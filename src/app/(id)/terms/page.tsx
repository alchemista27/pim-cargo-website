import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/terms",
  title: "Syarat & Ketentuan | PIM Cargo",
  description: "Syarat yang berlaku saat Anda meminta penawaran, memesan layanan atau membuat pesanan dengan PT Permata Indika Mandiri.",
  lang: 'id',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

export default function TermsIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/terms"},{"name":"a>","path":"/terms"},{"name":"Syarat & Ketentuan","path":"/terms"}], 'id')} />
      <section className="phero">
   <div className="wrap">
    <p className="crumb"><Link href="/">Beranda</Link> / Syarat & Ketentuan</p>
    <p className="eyebrow lt">Legal</p>
    <h1>Syarat & Ketentuan</h1>
    <p className="lead">Syarat yang berlaku saat Anda meminta penawaran, memesan layanan atau membuat pesanan dengan PT Permata Indika Mandiri.</p>
   </div>
  </section>
  <section className="sec">
   <div className="wrap legal-doc">
    <aside className="toc">
     <p className="eyebrow">Daftar isi</p>
     <a href="#t1">Persetujuan atas syarat ini</a><a href="#t2">Layanan kami</a><a href="#t3">Penawaran dan pemesanan</a><a href="#t4">Pembayaran</a><a href="#t5">Perubahan dan pembatalan</a><a href="#t6">Kargo dan pengiriman</a><a href="#t7">Truk sewaan</a><a href="#t8">Pesanan perbaikan dan pelumas</a><a href="#t9">Penggunaan dan informasi situs</a><a href="#t10">Batasan tanggung jawab</a><a href="#t11">Perubahan syarat ini</a><a href="#t12">Hukum yang berlaku dan kontak</a>
     <p className="updated">Terakhir diperbarui: [Tanggal]</p>
    </aside>
    <div>
     <div className="tcard" id="t1">
      <div className="num">Bagian 01</div>
      <h2>Persetujuan atas syarat ini</h2>
      <p>Syarat dan Ketentuan ini mengatur penggunaan situs PT Permata Indika Mandiri (PIM) dan setiap penawaran, pemesanan, pengiriman, sewa, perbaikan, atau pesanan pasokan yang dibuat dengan kami.</p>
      <p>Dengan meminta penawaran, membuat pesanan, atau menggunakan layanan kami, Anda setuju dengan syarat ini. Jika tidak setuju, mohon jangan gunakan layanan kami.</p>
     </div>
     <div className="tcard" id="t2">
      <div className="num">Bagian 02</div>
      <h2>Layanan kami</h2>
      <p>PIM menyediakan cargo, project cargo, special handling cargo (emas, motor dan mobil), sewa dump truck (CDD dan CDL), sewa box, sewa refrigerated, layanan relokasi, layanan gudang, dan agen penjualan pelumas.</p>
      <p>Rincian setiap layanan, termasuk yang sudah termasuk, dijelaskan di halamannya masing-masing. Jika penawaran atau pesanan menyatakan hal lain, penawaran atau pesanan itulah yang berlaku untuk pekerjaan tersebut.</p>
     </div>
     <div className="tcard" id="t3">
      <div className="num">Bagian 03</div>
      <h2>Penawaran dan pemesanan</h2>
      <p>Penawaran didasarkan pada informasi yang Anda berikan: asal, tujuan, jenis muatan, berat, dimensi, tanggal dan jenis armada. Pastikan informasi ini akurat dan lengkap.</p>
      <p>Tarif final dikonfirmasi setelah tim kami meninjau muatan atau proyek. Pemesanan hanya dikonfirmasi setelah tarif, jadwal dan armada disepakati dengan Anda secara tertulis.</p>
     </div>
     <div className="tcard" id="t4">
      <div className="num">Bagian 04</div>
      <h2>Pembayaran</h2>
      <p>Faktur diterbitkan sesuai penawaran atau pesanan Anda. Pembayaran jatuh tempo sesuai syarat yang tertera di faktur.</p>
      <p>Biaya tambahan seperti waktu tunggu, pemuatan atau pembongkaran khusus, akses terbatas dan surcharge BBM akan dicantumkan di penawaran jika sudah diketahui sebelumnya. Biaya lain akan disepakati dengan Anda sebelum diterapkan.</p>
     </div>
     <div className="tcard" id="t5">
      <div className="num">Bagian 05</div>
      <h2>Perubahan dan pembatalan</h2>
      <p>Anda dapat meminta perubahan atau pembatalan pemesanan. Perubahan bergantung pada ketersediaan dan bisa mengubah tarif. Biaya pembatalan, bila ada, akan dicantumkan di penawaran atau pesanan.</p>
      <p>Kami dapat mengubah atau membatalkan jadwal karena cuaca, kondisi jalan, pembatasan pemerintah, atau kejadian lain di luar kendali kami. Kami akan memberi tahu Anda sedini mungkin dan menawarkan jadwal baru bila memungkinkan.</p>
     </div>
     <div className="tcard" id="t6">
      <div className="num">Bagian 06</div>
      <h2>Kargo dan pengiriman</h2>
      <p>Anda bertanggung jawab atas keakuratan deskripsi muatan, berat, pengemasan dan dokumen, termasuk faktur komersial, daftar kemasan dan izin yang diperlukan muatan.</p>
      <p>Barang terlarang, berbahaya atau ilegal tidak dapat dikirim. Tanyakan tim kami sebelum memesan hal yang tidak biasa.</p>
      <p>Mohon asuransikan muatan Anda jika nilainya tinggi. Klaim kehilangan atau kerusakan harus diajukan kepada kami secara tertulis dalam jangka waktu yang tercantum di dokumen pengiriman, disertai bukti pendukung.</p>
     </div>
     <div className="tcard" id="t7">
      <div className="num">Bagian 07</div>
      <h2>Truk sewaan</h2>
      <p>Truk sewaan hanya boleh dipakai untuk tujuan yang sah, sesuai kapasitas dan di jalan yang diizinkan.</p>
      <p>Penyewa bertanggung jawab atas kehilangan atau kerusakan truk selama masa sewa, kecuali keausan wajar dan kerusakan yang sudah ada saat serah terima. Laporkan kerusakan atau gangguan kepada kami segera setelah terjadi.</p>
      <p>Sopir wajib memiliki kelas SIM yang sesuai dengan truk. Bila kami sediakan sopir, ia bekerja sesuai instruksi dispatch kami.</p>
     </div>
     <div className="tcard" id="t8">
      <div className="num">Bagian 08</div>
      <h2>Pesanan pelumas dan lainnya</h2>
      <p>Suku cadang dan pelumas dikirim sesuai deskripsi pada pesanan. Mohon periksa pengiriman saat tiba dan beri tahu kami jika ada masalah dalam waktu yang wajar.</p>
     </div>
     <div className="tcard" id="t9">
      <div className="num">Bagian 09</div>
      <h2>Penggunaan dan informasi situs</h2>
      <p>Informasi di situs ini disediakan sebagai panduan umum. Harga, layanan dan ketersediaan dapat berubah, dan hanya dikonfirmasi lewat penawaran atau pesanan.</p>
      <p>Detail kontak, seperti CS@permataindika.com, disediakan agar Anda bisa menghubungi tim layanan pelanggan kami. Mohon jangan gunakan situs ini untuk mengirim informasi pribadi yang rahasia atau sensitif.</p>
     </div>
     <div className="tcard" id="t10">
      <div className="num">Bagian 10</div>
      <h2>Batasan tanggung jawab</h2>
      <p>Sejauh diizinkan hukum, PIM tidak bertanggung jawab atas kerugian tidak langsung, insidental atau konsekuensial, termasuk hilangnya keuntungan atau terhentinya usaha.</p>
      <p>Tidak ada dalam syarat ini yang membatasi tanggung jawab yang tidak dapat dibatasi menurut hukum Republik Indonesia.</p>
     </div>
     <div className="tcard" id="t11">
      <div className="num">Bagian 11</div>
      <h2>Perubahan syarat ini</h2>
      <p>Kami dapat memperbarui syarat ini dari waktu ke waktu. Versi yang dipublikasikan di halaman ini berlaku untuk setiap penawaran, pemesanan atau pesanan setelah pembaruan.</p>
     </div>
     <div className="tcard" id="t12">
      <div className="num">Bagian 12</div>
      <h2>Hukum yang berlaku dan kontak</h2>
      <p>Syarat ini diatur oleh hukum Republik Indonesia.</p>
      <p>Untuk pertanyaan tentang syarat ini, hubungi CS@permataindika.com atau telepon <a href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">0811-1192-7989</a>.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <h2>Pertanyaan tentang syarat ini?</h2>
    <a className="btn ghost big" href="mailto:CS@permataindika.com">Email CS@permataindika.com</a>
   </div>
  </section>
    </>
  );
}
