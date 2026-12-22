import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-office-relocation",
  title: "Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja | PIM Cargo",
  description: "Relokasi yang baik dimulai berminggu-minggu sebelum truk datang: survei, label yang jelas, dan rencana untuk setiap departemen.",
  lang: 'id',
  image: "/images/jasa-relokasi-kantor.webp",
  type: "article",
});

export default function ArticleOfficeRelocationIdPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-office-relocation"},{"name":"a>","path":"/article-office-relocation"},{"name":"News<","path":"/article-office-relocation"},{"name":"a>","path":"/article-office-relocation"},{"name":"Layanan Relokasi","path":"/article-office-relocation"}], 'id')} />
      <JsonLd data={buildArticleSchema({ headline: "Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja", description: "Relokasi yang baik dimulai berminggu-minggu sebelum truk datang: survei, label yang jelas, dan rencana untuk setiap departemen.", path: "/article-office-relocation", lang: 'id', image: "/images/jasa-relokasi-kantor.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Beranda</Link> / <Link href="/news">Berita</Link> / Layanan Relokasi</p>
     <p className="eyebrow lt">Layanan Relokasi</p>
     <h1>Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja</h1>
     <p className="lead">Relokasi yang baik dimulai berminggu-minggu sebelum truk datang: survei, label yang jelas, dan rencana untuk setiap departemen.</p>
    </div>
    <img src="/images/jasa-relokasi-kantor.webp" alt="Relokasi kantor: cara merencanakan pindahan tanpa kehilangan hari kerja" width={800} height={1200} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">Dalam artikel ini</p>
     <ol>
      <li><a href="#s1">Mulai dengan survei</a></li>
      <li><a href="#s2">Beri label setiap barang</a></li>
      <li><a href="#s3">Rencanakan harinya</a></li>
     </ol>
     <div className="cta-card">
      <h4>Butuh truk atau penawaran?</h4>
      <p>Beri tahu kami apa yang akan dipindahkan, kami balas dengan pilihan.</p>
      <Link className="btn cta-b" href="/#quote">Minta penawaran</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/relocation-service" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Lihat Layanan Relokasi →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Mulai dengan survei</h2>
     <p>Tinjau kedua lokasi sebelum pindah. Catat akses jalan, lift dan tangga, parkir truk, dan tempat setiap departemen.</p>
     <h2 id="s2">Beri label setiap barang</h2>
     <ul>
      <li>Beri nomor setiap box dan perabot</li>
      <li>Samakan label dengan ruangan di lokasi baru</li>
      <li>Simpan daftar isi setiap box</li>
      <li>Bawa dokumen dan peralatan penting bersama Anda</li>
     </ul>
     <h2 id="s3">Rencanakan harinya</h2>
     <p>Sepakati tanggal pindah, tim dan ukuran truk sebelumnya. Mengecek barang masuk di lokasi baru mencegah ada yang hilang.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Baca lanjut</p>
    <h2>Lebih banyak dari berita kami.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Warehouse Service" data-text="warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service" href="/article-warehouse-storage"><img src="/images/penyimpanan-stok-gudang.webp" alt="Penyimpanan gudang: menjaga stok tertata dan mudah ditemukan" width={1200} height={800} loading="lazy" decoding="async" /> 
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
      </div></Link><Link className="scard item" data-cat="Project Cargo" data-text="project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo" href="/article-project-cargo"><img src="/images/project-cargo-alat-berat.webp" alt="Project cargo: merencanakan pemindahan alat berat" width={1200} height={898} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Project Cargo</i>
       <h3>Project cargo: merencanakan pemindahan alat berat</h3>
       <p>Alat berat tidak muat di truk standar. Survei rute, pemilihan trailer dan satu koordinator membuat perbedaan.</p>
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
