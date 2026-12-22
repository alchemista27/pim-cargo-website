import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="phero">
      <div className="wrap">
        <p className="eyebrow lt">404</p>
        <h1>Halaman tidak ditemukan.</h1>
        <p className="lead">Halaman yang Anda cari mungkin telah dipindahkan atau alamatnya tidak tersedia.</p>
        <div className="row" style={{ marginTop: '28px' }}>
          <Link className="btn cta-b big" href="/">
            Kembali ke Beranda
          </Link>
          <Link className="btn ghost big" href="/services">
            Lihat Layanan
          </Link>
        </div>
      </div>
    </section>
  );
}
