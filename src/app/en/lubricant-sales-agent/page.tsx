import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/lubricant-sales-agent",
  title: "Lubricant sales agent for fleets. | PIM Cargo",
  description: "We act as your sales agent for engine, hydraulic and gear lubricants, supplied in drums and bulk for dump truck fleets.",
  lang: 'en',
  image: "/images/pelumas-dump-truck-pim.webp",
  type: "website",
});

export default function LubricantSalesAgentEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/lubricant-sales-agent"},{"name":"a>","path":"/lubricant-sales-agent"},{"name":"Services<","path":"/lubricant-sales-agent"},{"name":"a>","path":"/lubricant-sales-agent"},{"name":"Lubricant Sales Agent","path":"/lubricant-sales-agent"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"Can I buy in bulk?","answer":"Yes. We supply by the drum and in bulk for fleets."},{"question":"Can you set up regular deliveries?","answer":"Yes. Scheduled reorders keep your fleet supplied."},{"question":"Can you advise which oil to use?","answer":"Yes. Tell us your truck models and we will recommend."}])} />
      <JsonLd data={buildServiceSchema({ name: "Lubricant sales agent for fleets.", description: "We act as your sales agent for engine, hydraulic and gear lubricants, supplied in drums and bulk for dump truck fleets.", path: "/lubricant-sales-agent", lang: 'en', image: "/images/pelumas-dump-truck-pim.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Lubricant Sales Agent</p>
     <p className="eyebrow lt">Service 06 · Lubricant Sales Agent</p>
     <h1>Lubricant sales agent for fleets.</h1>
     <p className="lead">We act as your sales agent for engine, hydraulic and gear lubricants, supplied in drums and bulk for dump truck fleets.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/pelumas-dump-truck-pim.webp" alt="Lubricant sales agent for fleets." width={667} height={1000} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>The right oil for every part of the truck.</h2>
     <p className="lead">As a lubricant sales agent, we recommend products for your fleet, supply them in drums and bulk, and set up scheduled reorders so supply never runs short.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Engine oil for diesel dump truck engines</li>
      <li>Hydraulic oil for tipper systems</li>
      <li>Gear and transmission fluids</li>
      <li>Greases for chassis and pivot points</li>
      <li>Drum and bulk supply</li>
      <li>Scheduled reorders for fleets</li>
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
      <h4>Engine oil</h4>
      <p>For diesel dump truck engines.</p>
     </div>
     <div>
      <h4>Hydraulic oil</h4>
      <p>For tipper and hoist systems.</p>
     </div>
     <div>
      <h4>Gear and transmission</h4>
      <p>Fluids for drivetrain protection.</p>
     </div>
     <div>
      <h4>Grease</h4>
      <p>For chassis and pivot points.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/pasokan-pelumas-industri.webp" alt="Lubricant Sales Agent" className="banner" width={1200} height={800} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Tell us your fleet</h4>
      <p>Truck types and current oil in use.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Get recommendations</h4>
      <p>We suggest products for your fleet.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Confirm order</h4>
      <p>Quantity, price and delivery agreed.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Scheduled reorders</h4>
      <p>Supply on a set schedule.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about lubricant sales agent.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Can I buy in bulk?</summary>
      <p>Yes. We supply by the drum and in bulk for fleets.</p>
     </details>
     <details>
      <summary>Can you set up regular deliveries?</summary>
      <p>Yes. Scheduled reorders keep your fleet supplied.</p>
     </details>
     <details>
      <summary>Can you advise which oil to use?</summary>
      <p>Yes. Tell us your truck models and we will recommend.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/cargo"><i>07</i> 
      <h3>Cargo</h3> 
      <p>Land transportation on our own fleet, with dispatch that keeps you updated from pickup to delivery.</p>
      <em>→</em></Link><Link className="svc" href="/en/project-cargo"><i>08</i> 
      <h3>Project Cargo</h3> 
      <p>Heavy and oversized loads for construction, mining and industrial projects, planned step by step.</p> 
      <em>→</em></Link><Link className="svc" href="/en/special-handling-cargo"><i>09</i> 
      <h3>Special Handling Cargo</h3> 
      <p>Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.</p> 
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
