import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PopularRoutesSection } from '@/components/PopularRoutesSection';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/services",
  title: "Sembilan layanan, satu mitra yang bertanggung jawab. | PIM Cargo",
  description: "Dari kargo darat dan special handling sampai sewa, relokasi, pergudangan dan pelumas, PT Permata Indika Mandiri menangani apa yang dikirim dan dirawat bisnis Anda.",
  lang: 'id',
  image: "/images/armada-truk-jalan-tol-pim.webp",
  type: "website",
});

export default function ServicesIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/services"},{"name":"a>","path":"/services"},{"name":"Layanan","path":"/services"}], 'id')} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / Layanan</p>
     <p className="eyebrow lt">Layanan kami</p>
     <h1>Sembilan layanan, satu mitra yang bertanggung jawab.</h1>
     <p className="lead">Dari kargo darat dan special handling sampai sewa, relokasi, pergudangan dan pelumas, PT Permata Indika Mandiri menangani apa yang dikirim dan dirawat bisnis Anda.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Minta penawaran</Link><Link className="btn ghost big" href="/services">Semua layanan</Link>
     </div>
    </div>
    <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Sembilan layanan, satu mitra yang bertanggung jawab." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Pilih layanan</p>
    <h2>Pilih layanan yang Anda butuhkan, lihat yang termasuk.</h2>
    <div className="sgrid">
     <Link className="scard" href="/dump-truck-rental"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="Sewa Dump Truck" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>01</i>
       <h3>Sewa Dump Truck</h3>
       <p>Dump truck CDD dan CDL untuk pekerjaan tanah, angkut dan proyek konstruksi.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/box-rental"><img src="/images/foto-revisi-box-rental.webp" alt="Truk box untuk Sewa Box" width={1200} height={717} loading="lazy" decoding="async" />
      <div className="b">
       <i>02</i>
       <h3>Sewa Box</h3>
       <p>Truk box tertutup untuk barang berpalet dan kemasan, disewa harian, mingguan atau per proyek.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/refrigerated-rental"><img src="/images/sewa-truk-pendingin-reefer.webp" alt="Sewa Refrigerated" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>03</i>
       <h3>Sewa Refrigerated</h3>
       <p>Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/relocation-service"><img src="/images/jasa-relokasi-peralatan.webp" alt="Layanan Relokasi" width={667} height={1000} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>04</i>
       <h3>Layanan Relokasi</h3>
       <p>Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan sampai penempatan.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/warehouse-service"><img src="/images/layanan-gudang-penyimpanan.webp" alt="Layanan Gudang" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>05</i>
       <h3>Layanan Gudang</h3>
       <p>Dukungan penyimpanan, penanganan dan pergerakan stok, dengan catatan stok yang bisa Anda periksa.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/lubricant-sales-agent"><img src="/images/pelumas-dump-truck-pim.webp" alt="Agen Penjualan Pelumas" width={667} height={1000} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>06</i>
       <h3>Agen Penjualan Pelumas</h3>
       <p>Pelumas mesin, hidrolik dan gardan untuk armada dump truck, dengan pemesanan ulang terjadwal.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/cargo"><img src="/images/armada-truk-jalan-tol-pim.webp" alt="Kargo" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>07</i>
       <h3>Kargo</h3>
       <p>Kargo darat dengan armada sendiri, dispatch yang terus memberi kabar dari penjemputan sampai pengiriman.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/project-cargo"><img src="/images/layanan-project-cargo-berat.webp" alt="Project Cargo" width={1200} height={748} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>08</i>
       <h3>Project Cargo</h3>
       <p>Muatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan langkah demi langkah.</p>
       <span>Lihat detail →</span>
      </div></Link><Link className="scard" href="/special-handling-cargo"><img src="/images/pengangkutan-khusus-aman.webp" alt="Special Handling Cargo" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>09</i>
       <h3>Special Handling Cargo</h3>
       <p>Pengangkutan aman untuk emas, kendaraan roda dua dan roda empat, dengan penanganan hati-hati dari penjemputan sampai pengiriman.</p>
       <span>Lihat detail →</span>
      </div></Link>
    </div>
   </div>
  </section>
  <PopularRoutesSection lang="id" />
  <section className="cta-p">
   <div className="wrap">
    <h2>Butuh penawaran untuk pindahan berikutnya?</h2>
    <Link className="btn ghost big" href="/#quote">Minta penawaran</Link>
   </div>
  </section>
    </>
  );
}
