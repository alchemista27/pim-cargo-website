import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/relocation-service",
  title: "Relocation service for offices, stock and equipment. | PIM Cargo",
  description: "Planned moves of offices, equipment and stock between sites, from packing and loading to unloading and placement.",
  lang: 'en',
  image: "/images/jasa-relokasi-peralatan.webp",
  type: "website",
});

export default function RelocationServiceEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/relocation-service"},{"name":"a>","path":"/relocation-service"},{"name":"Services<","path":"/relocation-service"},{"name":"a>","path":"/relocation-service"},{"name":"Relocation Service","path":"/relocation-service"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"Can you move only part of an office?","answer":"Yes. We can move one department, equipment or stock on its own."},{"question":"Do you handle packing?","answer":"Yes. We pack and label items, or work with the packing you have already done."},{"question":"Will you move outside working hours?","answer":"Where the site allows it, we can plan moves outside working hours."}])} />
      <JsonLd data={buildServiceSchema({ name: "Relocation service for offices, stock and equipment.", description: "Planned moves of offices, equipment and stock between sites, from packing and loading to unloading and placement.", path: "/relocation-service", lang: 'en', image: "/images/jasa-relokasi-peralatan.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Relocation Service</p>
     <p className="eyebrow lt">Service 04 · Relocation Service</p>
     <h1>Relocation service for offices, stock and equipment.</h1>
     <p className="lead">Planned moves of offices, equipment and stock between sites, from packing and loading to unloading and placement.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/jasa-relokasi-peralatan.webp" alt="Relocation service for offices, stock and equipment." width={667} height={1000} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>Move the business, not just the boxes.</h2>
     <p className="lead">A relocation touches everything at once. We plan the move with you, pack and label every item, transport it on the right truck, and check it in at the new site.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Site survey and move planning</li>
      <li>Packing and labelling of items</li>
      <li>Loading, transport and unloading</li>
      <li>Office furniture and equipment handling</li>
      <li>Stock and inventory moves</li>
      <li>Inventory check at the new site</li>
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
      <h4>Planned moves</h4>
      <p>A schedule that fits your working hours.</p>
     </div>
     <div>
      <h4>Labelled items</h4>
      <p>Every box mapped to its room.</p>
     </div>
     <div>
      <h4>Right truck</h4>
      <p>Matched to what you are moving.</p>
     </div>
     <div>
      <h4>Checked in</h4>
      <p>Inventory confirmed at the new site.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/tim-relokasi-kantor.webp" alt="Relocation Service" className="banner" width={667} height={1000} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Site survey</h4>
      <p>We look at both sites and the items.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Move plan</h4>
      <p>Schedule, team and truck agreed.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Pack and move</h4>
      <p>Items packed, labelled and transported.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Check in</h4>
      <p>Everything confirmed at the new site.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about relocation service.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Can you move only part of an office?</summary>
      <p>Yes. We can move one department, equipment or stock on its own.</p>
     </details>
     <details>
      <summary>Do you handle packing?</summary>
      <p>Yes. We pack and label items, or work with the packing you have already done.</p>
     </details>
     <details>
      <summary>Will you move outside working hours?</summary>
      <p>Where the site allows it, we can plan moves outside working hours.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/warehouse-service"><i>05</i> 
      <h3>Warehouse Service</h3> 
      <p>Storage, handling and stock movement support, with stock records you can check.</p> 
      <em>→</em></Link><Link className="svc" href="/en/lubricant-sales-agent"><i>06</i> 
      <h3>Lubricant Sales Agent</h3> 
      <p>Engine, hydraulic and gear lubricants supplied for dump truck fleets, with scheduled reorders.</p> 
      <em>→</em></Link><Link className="svc" href="/en/cargo"><i>07</i> 
      <h3>Cargo</h3> 
      <p>Land transportation on our own fleet, with dispatch that keeps you updated from pickup to delivery.</p>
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
