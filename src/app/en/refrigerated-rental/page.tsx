import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/refrigerated-rental",
  title: "Refrigerated truck rental for temperature-sensitive cargo. | PIM Cargo",
  description: "Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.",
  lang: 'en',
  image: "/images/sewa-truk-pendingin-reefer.webp",
  type: "website",
});

export default function RefrigeratedRentalEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/refrigerated-rental"},{"name":"a>","path":"/refrigerated-rental"},{"name":"Services<","path":"/refrigerated-rental"},{"name":"a>","path":"/refrigerated-rental"},{"name":"Refrigerated Rental","path":"/refrigerated-rental"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"When do I need a refrigerated truck?","answer":"When your goods must stay within a set temperature range during transport."},{"question":"Can you hold a specific temperature?","answer":"We confirm the set point before booking, so you know the truck can meet it."},{"question":"Do you include a driver?","answer":"Ask us when you book. We can arrange one with the truck."}])} />
      <JsonLd data={buildServiceSchema({ name: "Refrigerated truck rental for temperature-sensitive cargo.", description: "Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.", path: "/refrigerated-rental", lang: 'en', image: "/images/sewa-truk-pendingin-reefer.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Refrigerated Rental</p>
     <p className="eyebrow lt">Service 03 · Refrigerated Rental</p>
     <h1>Refrigerated truck rental for temperature-sensitive cargo.</h1>
     <p className="lead">Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/sewa-truk-pendingin-reefer.webp" alt="Refrigerated truck rental for temperature-sensitive cargo." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>Cold where it matters, from loading to delivery.</h2>
     <p className="lead">Choose a refrigerated box truck when your goods must stay within a set temperature. Confirm the set point before you book, and we will share readings for the trip where needed.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Refrigerated box trucks for temperature-controlled loads</li>
      <li>Set point confirmed before loading</li>
      <li>Daily, weekly and project-based rental</li>
      <li>Driver available on request</li>
      <li>Temperature readings shared on request</li>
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
      <h4>Set-point control</h4>
      <p>Agreed temperature before loading.</p>
     </div>
     <div>
      <h4>Food and medicine</h4>
      <p>Suited to sensitive goods.</p>
     </div>
     <div>
      <h4>Flexible rental</h4>
      <p>Daily, weekly or per project.</p>
     </div>
     <div>
      <h4>Records on request</h4>
      <p>Readings shared for your receiver.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/truk-pendingin-cold-chain.webp" alt="Refrigerated Rental" className="banner" width={667} height={1000} loading="lazy" decoding="async" />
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
      <p>Goods, volume and required temperature.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Confirm set point</h4>
      <p>We confirm the truck can hold it.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Confirm booking</h4>
      <p>Rate and schedule agreed in writing.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Ready to load</h4>
      <p>Truck delivered ready to load.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about refrigerated rental.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>When do I need a refrigerated truck?</summary>
      <p>When your goods must stay within a set temperature range during transport.</p>
     </details>
     <details>
      <summary>Can you hold a specific temperature?</summary>
      <p>We confirm the set point before booking, so you know the truck can meet it.</p>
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
     <Link className="svc" href="/en/relocation-service"><i>04</i> 
      <h3>Relocation Service</h3> 
      <p>Planned moves of offices, equipment and stock between sites, from packing to placement.</p> 
      <em>→</em></Link><Link className="svc" href="/en/warehouse-service"><i>05</i> 
      <h3>Warehouse Service</h3> 
      <p>Storage, handling and stock movement support, with stock records you can check.</p> 
      <em>→</em></Link><Link className="svc" href="/en/lubricant-sales-agent"><i>06</i> 
      <h3>Lubricant Sales Agent</h3> 
      <p>Engine, hydraulic and gear lubricants supplied for dump truck fleets, with scheduled reorders.</p> 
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
