import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/special-handling-cargo",
  title: "Special handling cargo: gold, motorcycles and cars. | PIM Cargo",
  description: "Careful, secure transport for high-value goods and vehicles, from two-wheel motorcycles to four-wheel cars.",
  lang: 'en',
  image: "/images/pengangkutan-khusus-aman.webp",
  type: "website",
});

export default function SpecialHandlingCargoEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/special-handling-cargo"},{"name":"a>","path":"/special-handling-cargo"},{"name":"Services<","path":"/special-handling-cargo"},{"name":"a>","path":"/special-handling-cargo"},{"name":"Special Handling Cargo","path":"/special-handling-cargo"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"Can you move gold?","answer":"Yes. We agree the handling and security arrangement with you before pickup."},{"question":"How do you protect motorcycles and cars?","answer":"Vehicles are secured with tie-downs and checked before and after loading."},{"question":"Do you move one vehicle or several?","answer":"Both. We can move a single vehicle or a full car carrier load."}])} />
      <JsonLd data={buildServiceSchema({ name: "Special handling cargo: gold, motorcycles and cars.", description: "Careful, secure transport for high-value goods and vehicles, from two-wheel motorcycles to four-wheel cars.", path: "/special-handling-cargo", lang: 'en', image: "/images/pengangkutan-khusus-aman.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Special Handling Cargo</p>
     <p className="eyebrow lt">Service 09 · Special Handling Cargo</p>
     <h1>Special handling cargo: gold, motorcycles and cars.</h1>
     <p className="lead">Careful, secure transport for high-value goods and vehicles, from two-wheel motorcycles to four-wheel cars.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/pengangkutan-khusus-aman.webp" alt="Special handling cargo: gold, motorcycles and cars." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>Valuable cargo, handled with extra care.</h2>
     <p className="lead">Some cargo needs more than a standard truck. We arrange secure loading and tie-down for two-wheel and four-wheel vehicles, and agree handling and security arrangements for high-value goods such as gold before the move.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Gold and other high-value goods, with agreed security arrangements</li>
      <li>Two-wheel vehicles (motorcycles and scooters)</li>
      <li>Four-wheel vehicles (cars and small vehicles)</li>
      <li>Secure loading, tie-down and protection</li>
      <li>Documentation and handover checks</li>
      <li>Status updates and proof of delivery</li>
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
      <h4>Secure handling</h4>
      <p>Extra checks at loading and unloading.</p>
     </div>
     <div>
      <h4>Vehicle-ready</h4>
      <p>Motorcycles and cars secured for the road.</p>
     </div>
     <div>
      <h4>Agreed security</h4>
      <p>Arrangements confirmed before pickup.</p>
     </div>
     <div>
      <h4>Signed handover</h4>
      <p>Proof of delivery for every load.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/special-handling-kendaraan-emas.webp" alt="Special Handling Cargo" className="banner" width={1200} height={900} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Tell us what you move</h4>
      <p>Item type, value and quantity.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Plan security</h4>
      <p>Vehicle, tie-down or security agreed.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Confirm booking</h4>
      <p>Rate, schedule and handover agreed.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Move and hand over</h4>
      <p>Delivered and signed for.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about special handling cargo.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Can you move gold?</summary>
      <p>Yes. We agree the handling and security arrangement with you before pickup.</p>
     </details>
     <details>
      <summary>How do you protect motorcycles and cars?</summary>
      <p>Vehicles are secured with tie-downs and checked before and after loading.</p>
     </details>
     <details>
      <summary>Do you move one vehicle or several?</summary>
      <p>Both. We can move a single vehicle or a full car carrier load.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/dump-truck-rental"><i>01</i> 
      <h3>Dump Truck Rental</h3> 
      <p>CDD and CDL dump trucks for earthwork, haulage and construction projects.</p> 
      <em>→</em></Link><Link className="svc" href="/en/box-rental"><i>02</i> 
      <h3>Box Rental</h3> 
      <p>Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.</p> 
      <em>→</em></Link><Link className="svc" href="/en/refrigerated-rental"><i>03</i> 
      <h3>Refrigerated Rental</h3> 
      <p>Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.</p> 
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
