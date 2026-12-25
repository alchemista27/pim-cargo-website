import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/box-rental",
  title: "Box rental for dry and packaged goods. | PIM Cargo",
  description: "Enclosed, non-refrigerated box trucks for palletised and packaged cargo, rented by the day, week or project.",
  lang: 'en',
  image: "/images/foto-revisi-box-rental.webp",
  type: "website",
});

export default function BoxRentalEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/box-rental"},{"name":"a>","path":"/box-rental"},{"name":"Services<","path":"/box-rental"},{"name":"a>","path":"/box-rental"},{"name":"Box Rental","path":"/box-rental"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"When is a non-refrigerated box enough?","answer":"When your goods do not need a set temperature during transport."},{"question":"Can I rent for a single day?","answer":"Yes. Daily rental is available, subject to availability."},{"question":"Do you include a driver?","answer":"Ask us when you book. We can arrange one with the truck."}])} />
      <JsonLd data={buildServiceSchema({ name: "Box rental for dry and packaged goods.", description: "Enclosed, non-refrigerated box trucks for palletised and packaged cargo, rented by the day, week or project.", path: "/box-rental", lang: 'en', image: "/images/foto-revisi-box-rental.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Box Rental</p>
     <p className="eyebrow lt">Service 02 · Box Rental</p>
     <h1>Box rental for dry and packaged goods.</h1>
     <p className="lead">Enclosed, non-refrigerated box trucks for palletised and packaged cargo, rented by the day, week or project.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img className="box-rental-hero-image" src="/images/foto-revisi-box-rental.webp" alt="Red box truck carrying enclosed cargo" width={1200} height={717} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>A closed box for goods that do not need temperature control.</h2>
     <p className="lead">A non-refrigerated box truck keeps rain, dust and handling damage off palletised and packaged goods. Tell us your load and we will confirm the truck size and rental length.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Enclosed box trucks for palletised and packaged goods</li>
      <li>Daily, weekly and monthly rental</li>
      <li>Driver available on request</li>
      <li>Dispatch support on every trip</li>
      <li>Trucks checked before handover</li>
      <li>Quotes confirmed before you book</li>
     </ul>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Why it works</p>
    <h2>Built around how your business actually runs.</h2>
    <div className="vals">
     <div>
      <h4>Enclosed body</h4>
      <p>Keeps goods dry and protected on the road.</p>
     </div>
     <div>
      <h4>Flexible rental</h4>
      <p>Daily, weekly or monthly.</p>
     </div>
     <div>
      <h4>Dispatch support</h4>
      <p>We keep you informed on every trip.</p>
     </div>
     <div>
      <h4>Checked before use</h4>
      <p>Each truck inspected before handover.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/armada-truk-box-pengiriman.webp" alt="Box Rental" className="banner" width={1200} height={801} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Tell us your load</h4>
      <p>Type of goods, size and weight.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Choose the truck</h4>
      <p>Size and rental length.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Confirm booking</h4>
      <p>Rate and schedule agreed in writing.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Ready to load</h4>
      <p>Truck delivered to your pickup point.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about box rental.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>When is a non-refrigerated box enough?</summary>
      <p>When your goods do not need a set temperature during transport.</p>
     </details>
     <details>
      <summary>Can I rent for a single day?</summary>
      <p>Yes. Daily rental is available, subject to availability.</p>
     </details>
     <details>
      <summary>Do you include a driver?</summary>
      <p>Ask us when you book. We can arrange one with the truck.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/refrigerated-rental"><i>03</i> 
      <h3>Refrigerated Rental</h3> 
      <p>Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.</p> 
      <em>→</em></Link><Link className="svc" href="/en/relocation-service"><i>04</i> 
      <h3>Relocation Service</h3> 
      <p>Planned moves of offices, equipment and stock between sites, from packing to placement.</p> 
      <em>→</em></Link><Link className="svc" href="/en/warehouse-service"><i>05</i> 
      <h3>Warehouse Service</h3> 
      <p>Storage, handling and stock movement support, with stock records you can check.</p> 
      <em>→</em></Link>
    </div>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <h2>Need a quote for your next move?</h2>
    <Link className="btn ghost big" href="/en#quote">Request a quote</Link>
   </div>
  </section>
    </>
  );
}
