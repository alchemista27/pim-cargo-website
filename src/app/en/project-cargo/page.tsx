import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/project-cargo",
  title: "Project cargo for heavy and oversized loads. | PIM Cargo",
  description: "Heavy and oversized equipment moved for construction, mining and industrial projects, planned from route survey to unloading.",
  lang: 'en',
  image: "/images/layanan-project-cargo-berat.webp",
  type: "website",
});

export default function ProjectCargoEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/project-cargo"},{"name":"a>","path":"/project-cargo"},{"name":"Services<","path":"/project-cargo"},{"name":"a>","path":"/project-cargo"},{"name":"Project Cargo","path":"/project-cargo"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"What counts as project cargo?","answer":"Loads too heavy or too large for a standard truck, such as machinery and equipment."},{"question":"Do you handle permits?","answer":"We support the permit and escort process. We will confirm what your route needs."},{"question":"Can you move equipment on a low-loader?","answer":"Yes. We match the trailer to the load weight and size."}])} />
      <JsonLd data={buildServiceSchema({ name: "Project cargo for heavy and oversized loads.", description: "Heavy and oversized equipment moved for construction, mining and industrial projects, planned from route survey to unloading.", path: "/project-cargo", lang: 'en', image: "/images/layanan-project-cargo-berat.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Project Cargo</p>
     <p className="eyebrow lt">Service 08 · Project Cargo</p>
     <h1>Project cargo for heavy and oversized loads.</h1>
     <p className="lead">Heavy and oversized equipment moved for construction, mining and industrial projects, planned from route survey to unloading.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/layanan-project-cargo-berat.webp" alt="Project cargo for heavy and oversized loads." width={1200} height={748} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>Heavy loads need a plan before the first wheel turns.</h2>
     <p className="lead">Project cargo means loads that do not fit a standard truck. We survey the route, confirm the vehicle and permits, plan loading and lifting, and move the load with a coordinated team.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Route survey and planning</li>
      <li>Flatbed and low-loader trailers</li>
      <li>Loading and securing of heavy equipment</li>
      <li>Oversized load coordination</li>
      <li>Permit and escort support where required</li>
      <li>Unloading and placement at site</li>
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
      <h4>Route first</h4>
      <p>Surveyed before any move.</p>
     </div>
     <div>
      <h4>Right trailer</h4>
      <p>Matched to weight and size.</p>
     </div>
     <div>
      <h4>Secured load</h4>
      <p>Equipment lashed and checked.</p>
     </div>
     <div>
      <h4>One coordinator</h4>
      <p>One team responsible for the whole move.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/project-cargo-alat-berat.webp" alt="Project Cargo" className="banner" width={1200} height={898} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Share the load</h4>
      <p>Dimensions, weight and destination.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Route survey</h4>
      <p>We check the road and access.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Plan and confirm</h4>
      <p>Trailer, permits and schedule agreed.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Move and place</h4>
      <p>Load delivered and placed at site.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about project cargo.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>What counts as project cargo?</summary>
      <p>Loads too heavy or too large for a standard truck, such as machinery and equipment.</p>
     </details>
     <details>
      <summary>Do you handle permits?</summary>
      <p>We support the permit and escort process. We will confirm what your route needs.</p>
     </details>
     <details>
      <summary>Can you move equipment on a low-loader?</summary>
      <p>Yes. We match the trailer to the load weight and size.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/special-handling-cargo"><i>09</i> 
      <h3>Special Handling Cargo</h3> 
      <p>Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.</p> 
      <em>→</em></Link><Link className="svc" href="/en/dump-truck-rental"><i>01</i> 
      <h3>Dump Truck Rental</h3> 
      <p>CDD and CDL dump trucks for earthwork, haulage and construction projects.</p> 
      <em>→</em></Link><Link className="svc" href="/en/box-rental"><i>02</i> 
      <h3>Box Rental</h3> 
      <p>Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.</p> 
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
