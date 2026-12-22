import Link from 'next/link';
import type { Metadata } from 'next';
import { B2BEnrollForm } from '@/components/B2BEnrollForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/b2b-cargo",
  title: "Pengiriman yang direncanakan untuk bisnis yang kirim setiap minggu. | PIM Cargo",
  description: "Tarif kontrak, rute khusus, dan satu koordinator akun untuk pengiriman rutin perusahaan Anda, dengan pembaruan dari penjemputan sampai bukti pengiriman.",
  lang: 'id',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

export default function B2bCargoIdPage() {
  return (
    <>
      
      <section className="ct-hero">
   <div className="wrap ct-hero-in">
    <div>
     <p className="eyebrow lt">B2B Cargo</p>
     <h1>Pengiriman yang direncanakan untuk bisnis yang kirim setiap minggu.</h1>
     <p className="lead">Tarif kontrak, rute khusus, dan satu koordinator akun untuk pengiriman rutin perusahaan Anda, dengan pembaruan dari penjemputan sampai bukti pengiriman.</p>
     <div className="row">
      <a className="btn cta-b big" href="#daftar">Daftarkan bisnis Anda</a> <a className="btn ghost big" href="https://wa.me/6281111927989" target="_blank" rel="noopener">Chat dengan sales</a>
     </div>
    </div>
    <B2BEnrollForm />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Bisnis ke bisnis</p>
    <h2>Pengiriman yang disusun mengikuti rantai pasok Anda, bukan hanya satu perjalanan.</h2>
    <div className="sgrid">
     <Link className="svc" href="/cargo"><i>01</i> 
      <h3>Rute khusus</h3> 
      <p>Jadwal jemput dan antar tetap di jalur yang paling sering Anda kirim.</p> 
      <em>→</em></Link><a className="svc" href="#daftar"><i>02</i> 
      <h3>Tarif kontrak</h3> 
      <p>Tarif disepakati per rute atau per proyek, dikonfirmasi tertulis sebelum Anda memesan.</p> 
      <em>→</em></a><Link className="svc" href="/about"><i>03</i> 
      <h3>Satu koordinator akun</h3> 
      <p>Satu kontak untuk perencanaan, pembaruan status, dan setiap perubahan di jalan.</p> 
      <em>→</em></Link>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Cara kami bekerja dengan bisnis</p>
    <h2>Dari panggilan pertama sampai kontrak berjalan dalam empat langkah.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Bagikan volume Anda</h4>
      <p>Rute, muatan, dan seberapa sering Anda kirim.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Sepakati tarif</h4>
      <p>Tarif dan jadwal dikonfirmasi tertulis.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Mulai dari satu jalur</h4>
      <p>Rute uji coba untuk memeriksa layanan.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Tinjau setiap bulan</h4>
      <p>Volume, catatan ketepatan waktu, dan tarif, ditinjau bersama.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Layanan untuk bisnis</p>
    <h2>Pilih layanan yang dipakai perusahaan Anda.</h2>
    <div className="grid3">
     <Link className="svc" href="/cargo"><i>01</i> 
      <h3>Kargo</h3> 
      <p>Kargo darat dengan armada sendiri, dispatch yang terus memberi kabar dari penjemputan sampai pengiriman.</p> 
      <em>→</em></Link><Link className="svc" href="/project-cargo"><i>02</i> 
      <h3>Project Cargo</h3> 
      <p>Muatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan langkah demi langkah.</p> 
      <em>→</em></Link><Link className="svc" href="/box-rental"><i>03</i> 
      <h3>Sewa Box</h3> 
      <p>Truk box tertutup untuk barang berpalet dan kemasan, disewa harian, mingguan atau per proyek.</p> 
      <em>→</em></Link><Link className="svc" href="/refrigerated-rental"><i>04</i> 
      <h3>Sewa Refrigerated</h3> 
      <p>Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.</p> 
      <em>→</em></Link><Link className="svc" href="/warehouse-service"><i>05</i> 
      <h3>Layanan Gudang</h3> 
      <p>Dukungan penyimpanan, penanganan dan pergerakan stok, agar barang Anda tertata dan siap dikirim.</p> 
      <em>→</em></Link><Link className="svc" href="/relocation-service"><i>06</i> 
      <h3>Layanan Relokasi</h3> 
      <p>Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan sampai penempatan.</p> 
      <em>→</em></Link>
    </div>
   </div>
  </section>
  <section className="cta">
   <div className="wrap cta-in">
    <div>
     <h2>Bicara dengan tim corporate sales kami.</h2>
     <p>Bagikan rute dan volume bulanan Anda. Kami membalas lewat WhatsApp pada jam kerja.</p>
     <p>Email: <a href="mailto:CS@permataindika.com">CS@permataindika.com</a></p>
    </div>
    <div className="row">
     <a className="btn cta-b big" href="https://wa.me/6281111927989" target="_blank" rel="noopener">Chat via WhatsApp</a> <a className="btn ghost big" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Telepon 0811-1192-7989</a>
    </div>
   </div>
  </section>
    </>
  );
}
