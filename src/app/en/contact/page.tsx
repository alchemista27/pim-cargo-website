import Link from 'next/link';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/contact",
  title: "Talk to the team that looks after your cargo. | PIM Cargo",
  description: "Tell us what you are moving and where. We reply on WhatsApp during office hours, and our dispatch desk runs 24/7 for shipments already on the road.",
  lang: 'en',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

export default function ContactEnPage() {
  return (
    <>
      
      <section className="ct-hero">
   <div className="wrap">
    <p className="eyebrow lt">Contact</p>
    <h1>Talk to the team that looks after your cargo.</h1>
    <p className="lead">Tell us what you are moving and where. We reply on WhatsApp during office hours, and our dispatch desk runs 24/7 for shipments already on the road.</p>
    <div className="row">
     <a className="btn cta-b big" href="https://wa.me/6281111927989" target="_blank" rel="noopener">Chat on WhatsApp</a> <a className="btn ghost big" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap ct-grid">
    <div className="ct-info">
     <p className="eyebrow">Reach us</p>
     <h2>Quotes, bookings and shipment updates.</h2>
     <dl className="ct-list">
      <div>
       <dt>WhatsApp &amp; phone</dt>
       <dd>
        <a href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">0811-1192-7989</a>
       </dd>
      </div>
      <div>
       <dt>Email</dt>
       <dd>
        <a href="mailto:CS@permataindika.com">CS@permataindika.com</a>
       </dd>
      </div>
      <div>
       <dt>Dispatch</dt>
       <dd>24/7 for shipments on the road</dd>
      </div>
      <div>
       <dt>Office</dt>
       <dd>Green Lake View Apartemen C1170, Jl. Dewi Sartika H. Sueb No. 28, RT 003/RW 001, Cipayung, Ciputat, Kota Tangerang Selatan, Banten</dd>
      </div>
     </dl>
     <p className="ct-note">Prefer a quick answer? Use the quick estimate on the <Link href="/en#est">home page</Link>.</p>
    </div>
    <ContactForm />
   </div>
  </section>
    </>
  );
}
