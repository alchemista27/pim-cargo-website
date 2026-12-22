import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/cargo",
  title: "Land cargo logistics across Indonesia. | PIM Cargo",
  description: "Full truckload and partial shipments on our own fleet, with updates at every stage until your goods are received.",
  lang: 'en',
  image: "/images/kargo-darat-armada-pim.webp",
  type: "website",
});

export default function CargoEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/cargo"},{"name":"a>","path":"/cargo"},{"name":"Services<","path":"/cargo"},{"name":"a>","path":"/cargo"},{"name":"Cargo","path":"/cargo"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"What do I need to book a cargo shipment?","answer":"Origin, destination, type of goods, weight and pickup date. Final rates are confirmed after our team reviews the cargo."},{"question":"Can I ship a small load?","answer":"Yes. Our partial and LTL service charges for the space your cargo takes up."},{"question":"How will I know if my shipment is late?","answer":"We tell you first, with the reason and a revised ETA."}])} />
      <JsonLd data={buildServiceSchema({ name: "Land cargo logistics across Indonesia.", description: "Full truckload and partial shipments on our own fleet, with updates at every stage until your goods are received.", path: "/cargo", lang: 'en', image: "/images/kargo-darat-armada-pim.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Cargo</p>
     <p className="eyebrow lt">Service 07 · Cargo</p>
     <h1>Land cargo logistics across Indonesia.</h1>
     <p className="lead">Full truckload and partial shipments on our own fleet, with updates at every stage until your goods are received.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/kargo-darat-armada-pim.webp" alt="Truk barang di jalan tol Indonesia" width={800} height={533} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>Cargo that moves on time, and stays visible the whole way.</h2>
     <p className="lead">Tell us what you are moving, from where and by when. We plan the route, assign the right truck, and keep one coordinator on your shipment from pickup to proof of delivery.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Full truckload (FTL) shipments</li>
      <li>Partial and LTL loads, paid by the space used</li>
      <li>Dedicated routes on fixed schedules</li>
      <li>Pickup verified with a shipment PIN</li>
      <li>Live status and ETA updates</li>
      <li>Signed proof of delivery</li>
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
      <h4>Own fleet</h4>
      <p>Trucks we run and maintain ourselves.</p>
     </div>
     <div>
      <h4>Central dispatch</h4>
      <p>One team watching every route.</p>
     </div>
     <div>
      <h4>Real-time status</h4>
      <p>Updates before you need to ask.</p>
     </div>
     <div>
      <h4>Proof of delivery</h4>
      <p>A signed receipt for every shipment.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/pengiriman-logistik-indonesia.webp" alt="Truk angkutan barang di Tol Cipali" className="banner" width={799} height={535} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Share details</h4>
      <p>Origin, destination, cargo details and dates.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Review estimate</h4>
      <p>See the price range and fleet options.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Confirm</h4>
      <p>Agree on rate, pickup and fleet with our team.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Track</h4>
      <p>Follow updates until arrival.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about cargo.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>What do I need to book a cargo shipment?</summary>
      <p>Origin, destination, type of goods, weight and pickup date. Final rates are confirmed after our team reviews the cargo.</p>
     </details>
     <details>
      <summary>Can I ship a small load?</summary>
      <p>Yes. Our partial and LTL service charges for the space your cargo takes up.</p>
     </details>
     <details>
      <summary>How will I know if my shipment is late?</summary>
      <p>We tell you first, with the reason and a revised ETA.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/project-cargo"><i>08</i> 
      <h3>Project Cargo</h3> 
      <p>Heavy and oversized loads for construction, mining and industrial projects, planned step by step.</p> 
      <em>→</em></Link><Link className="svc" href="/en/special-handling-cargo"><i>09</i> 
      <h3>Special Handling Cargo</h3> 
      <p>Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.</p> 
      <em>→</em></Link><Link className="svc" href="/en/dump-truck-rental"><i>01</i> 
      <h3>Dump Truck Rental</h3> 
      <p>CDD and CDL dump trucks for earthwork, haulage and construction projects.</p> 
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
