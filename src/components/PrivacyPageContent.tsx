import Link from 'next/link';
import { SITE_INFO, localizeHref, type Lang } from '@/data/site';
import { JsonLd } from './JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';

export function PrivacyPageContent({ lang }: { lang: Lang }) {
  const isId = lang === 'id';
  const crumbs = [
    { name: isId ? 'Beranda' : 'Home', path: '/' },
    { name: isId ? 'Kebijakan Privasi' : 'Privacy Policy', path: '/privacy' },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(crumbs, lang)} />
      <section className="phero">
        <div className="wrap">
          <p className="crumb">
            <Link href={localizeHref('/', lang)}>{isId ? 'Beranda' : 'Home'}</Link> /{' '}
            {isId ? 'Kebijakan Privasi' : 'Privacy Policy'}
          </p>
          <p className="eyebrow lt">{isId ? 'Privasi & Aksesibilitas' : 'Privacy & Accessibility'}</p>
          <h1>{isId ? 'Kebijakan Privasi' : 'Privacy Policy'}</h1>
          <p className="lead">
            {isId
              ? 'Penjelasan singkat mengenai bagaimana PT Permata Indika Mandiri mengelola informasi yang Anda kirimkan melalui situs web ini.'
              : 'How PT Permata Indika Mandiri handles the information you share through this website.'}
          </p>
          <p className="updated">
            {isId ? 'Terakhir diperbarui: Desember 2026' : 'Last updated: December 2026'}
          </p>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap legal-doc">
          <aside className="toc">
            <p className="eyebrow">{isId ? 'Daftar isi' : 'On this page'}</p>
            <a href="#data">{isId ? '1. Data yang kami terima' : '1. Information we receive'}</a>
            <a href="#usage">{isId ? '2. Penggunaan data' : '2. How we use it'}</a>
            <a href="#whatsapp">{isId ? '3. Komunikasi WhatsApp & Email' : '3. WhatsApp & email'}</a>
            <a href="#accessibility">{isId ? '4. Aksesibilitas' : '4. Accessibility'}</a>
            <a href="#contact">{isId ? '5. Hubungi kami' : '5. Contact us'}</a>
          </aside>

          <div>
            <div className="tcard" id="data">
              <div className="num">{isId ? 'Bagian 1' : 'Section 1'}</div>
              <h2>{isId ? 'Data yang kami terima' : 'Information we receive'}</h2>
              <p>
                {isId
                  ? 'Situs ini tidak menyimpan data pribadi di database publik. Informasi seperti nama, nama perusahaan, nomor WhatsApp, alamat email, kota asal/tujuan, dan detail muatan hanya Anda kirimkan secara sukarela saat menekan tombol kirim ke WhatsApp atau email.'
                  : 'This website does not store personal records in a public database. Details such as your name, company, WhatsApp number, email, origin/destination, and cargo specifications are shared voluntarily when you choose to message us via WhatsApp or email.'}
              </p>
            </div>

            <div className="tcard" id="usage">
              <div className="num">{isId ? 'Bagian 2' : 'Section 2'}</div>
              <h2>{isId ? 'Penggunaan data' : 'How we use it'}</h2>
              <p>
                {isId
                  ? 'Kami hanya menggunakan informasi tersebut untuk menghitung estimasi biaya pengiriman, menyiapkan penawaran harga, menjadwalkan armada, serta memberikan pembaruan status perjalanan dan bukti pengiriman.'
                  : 'We use this information strictly to prepare freight estimates, issue quotes, schedule fleet dispatches, and provide shipment status updates and proof of delivery.'}
              </p>
            </div>

            <div className="tcard" id="whatsapp">
              <div className="num">{isId ? 'Bagian 3' : 'Section 3'}</div>
              <h2>{isId ? 'Komunikasi WhatsApp & Email' : 'WhatsApp & email communication'}</h2>
              <p>
                {isId
                  ? 'Formulir estimasi cepat, penawaran, pendaftaran B2B, dan kontak membuka aplikasi WhatsApp menuju nomor resmi kami. Pesan Anda tunduk pada kebijakan privasi WhatsApp saat dikirim.'
                  : 'Our quick estimate, quote, B2B registration, and contact forms open WhatsApp addressed to our official business number. Sent messages are also governed by WhatsApp’s privacy policy.'}
              </p>
            </div>

            <div className="tcard" id="accessibility">
              <div className="num">{isId ? 'Bagian 4' : 'Section 4'}</div>
              <h2>{isId ? 'Aksesibilitas' : 'Accessibility'}</h2>
              <p>
                {isId
                  ? 'PT Permata Indika Mandiri berupaya menjaga situs web ini mudah digunakan di perangkat desktop maupun ponsel, termasuk dukungan navigasi keyboard (seperti tombol Escape untuk menutup menu), kontras teks yang jelas, dan deskripsi gambar yang informatif.'
                  : 'PT Permata Indika Mandiri strives to keep this website accessible across desktop and mobile devices, including keyboard navigation (such as Escape to close the menu drawer), clear colour contrast, and descriptive image text.'}
              </p>
            </div>

            <div className="tcard" id="contact">
              <div className="num">{isId ? 'Bagian 5' : 'Section 5'}</div>
              <h2>{isId ? 'Hubungi kami' : 'Contact us'}</h2>
              <p>
                {isId ? (
                  <>
                    Untuk pertanyaan terkait privasi atau aksesibilitas, hubungi{' '}
                    <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a> atau WhatsApp{' '}
                    <a href={SITE_INFO.phoneHref} target="_blank" rel="noopener noreferrer">
                      {SITE_INFO.phoneDisplay}
                    </a>
                    .
                  </>
                ) : (
                  <>
                    For questions about privacy or accessibility, email{' '}
                    <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a> or message us on
                    WhatsApp at{' '}
                    <a href={SITE_INFO.phoneHref} target="_blank" rel="noopener noreferrer">
                      {SITE_INFO.phoneDisplay}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
