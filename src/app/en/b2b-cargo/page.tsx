import Link from 'next/link';
import type { Metadata } from 'next';
import { B2BEnrollForm } from '@/components/B2BEnrollForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/b2b-cargo",
  title: "Freight planned for businesses that ship every week. | PIM Cargo",
  description: "Contract rates, dedicated routes and one account coordinator for your company's regular shipments, with updates from pickup until proof of delivery.",
  lang: 'en',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

export default function B2bCargoEnPage() {
  return (
    <>
      
      <section className="ct-hero">
   <div className="wrap ct-hero-in">
    <div>
     <p className="eyebrow lt">B2B Cargo</p>
     <h1>Freight planned for businesses that ship every week.</h1>
     <p className="lead">Contract rates, dedicated routes and one account coordinator for your company's regular shipments, with updates from pickup until proof of delivery.</p>
     <div className="row">
      <a className="btn cta-b big" href="#daftar">Enroll your business</a> <a className="btn ghost big" href="https://wa.me/6281111927989" target="_blank" rel="noopener">Chat with sales</a>
     </div>
    </div>
    <B2BEnrollForm />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Business to business</p>
    <h2>Freight planned around your supply chain, not just one trip.</h2>
    <div className="sgrid">
     <Link className="svc" href="/en/cargo"><i>01</i> 
      <h3>Dedicated routes</h3> 
      <p>Fixed pickup and delivery schedules on the lanes you ship most.</p> 
      <em>→</em></Link><a className="svc" href="#daftar"><i>02</i> 
      <h3>Contract rates</h3> 
      <p>Rates agreed per route or per project, confirmed in writing before you book.</p> 
      <em>→</em></a><Link className="svc" href="/en/about"><i>03</i> 
      <h3>One account coordinator</h3> 
      <p>One contact for planning, status updates and any change on the road.</p> 
      <em>→</em></Link>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">How we work with businesses</p>
    <h2>From first call to a running contract in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Share your volume</h4>
      <p>Routes, cargo and how often you ship.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Agree the rate</h4>
      <p>Rates and schedule confirmed in writing.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Start with one lane</h4>
      <p>A trial route to check the service.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Review every month</h4>
      <p>Volume, on-time record and rate, reviewed together.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Services for businesses</p>
    <h2>Choose the services your company uses.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/cargo"><i>01</i> 
      <h3>Cargo</h3> 
      <p>Land transportation on our own fleet, with dispatch that keeps you updated from pickup to delivery.</p>
      <em>→</em></Link><Link className="svc" href="/en/project-cargo"><i>02</i> 
      <h3>Project Cargo</h3> 
      <p>Heavy and oversized loads for construction, mining and industrial projects, planned step by step.</p> 
      <em>→</em></Link><Link className="svc" href="/en/box-rental"><i>03</i> 
      <h3>Box Rental</h3> 
      <p>Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.</p> 
      <em>→</em></Link><Link className="svc" href="/en/refrigerated-rental"><i>04</i> 
      <h3>Refrigerated Rental</h3> 
      <p>Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.</p> 
      <em>→</em></Link><Link className="svc" href="/en/warehouse-service"><i>05</i> 
      <h3>Warehouse Service</h3> 
      <p>Storage, handling and stock movement support, so your goods are kept in order and ready to ship.</p> 
      <em>→</em></Link><Link className="svc" href="/en/relocation-service"><i>06</i> 
      <h3>Relocation Service</h3> 
      <p>Planned moves of offices, equipment and stock between sites, from packing to placement.</p> 
      <em>→</em></Link>
    </div>
   </div>
  </section>
  <section className="cta">
   <div className="wrap cta-in">
    <div>
     <h2>Talk to our corporate sales team.</h2>
     <p>Share your routes and monthly volume. We reply on WhatsApp during office hours.</p>
     <p>Email: <a href="mailto:CS@permataindika.com">CS@permataindika.com</a></p>
    </div>
    <div className="row">
     <a className="btn cta-b big" href="https://wa.me/6281111927989" target="_blank" rel="noopener">Chat on WhatsApp</a> <a className="btn ghost big" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
   </div>
  </section>
    </>
  );
}
