import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-project-cargo",
  title: "Project cargo: planning the move of heavy equipment | PIM Cargo",
  description: "Heavy equipment does not fit a standard truck. Route survey, trailer choice and a single coordinator make the difference.",
  lang: 'en',
  image: "/images/project-cargo-alat-berat.webp",
  type: "article",
});

export default function ArticleProjectCargoEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-project-cargo"},{"name":"a>","path":"/article-project-cargo"},{"name":"News<","path":"/article-project-cargo"},{"name":"a>","path":"/article-project-cargo"},{"name":"Project Cargo","path":"/article-project-cargo"}], 'en')} />
      <JsonLd data={buildArticleSchema({ headline: "Project cargo: planning the move of heavy equipment", description: "Heavy equipment does not fit a standard truck. Route survey, trailer choice and a single coordinator make the difference.", path: "/article-project-cargo", lang: 'en', image: "/images/project-cargo-alat-berat.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/news">News</Link> / Project Cargo</p>
     <p className="eyebrow lt">Project Cargo</p>
     <h1>Project cargo: planning the move of heavy equipment</h1>
     <p className="lead">Heavy equipment does not fit a standard truck. Route survey, trailer choice and a single coordinator make the difference.</p>
    </div>
    <img src="/images/project-cargo-alat-berat.webp" alt="Project cargo: planning the move of heavy equipment" width={1200} height={898} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">What makes a load a project</a></li>
      <li><a href="#s2">What we plan before the move</a></li>
      <li><a href="#s3">One coordinator for the whole move</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/en#quote">Request a quote</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/en/project-cargo" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Explore Project Cargo →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">What makes a load a project</h2>
     <p>A project load is one that does not fit a standard truck: heavy machinery, equipment or oversized parts. These need a route survey and a plan before the move.</p>
     <h2 id="s2">What we plan before the move</h2>
     <ul>
      <li>Load weight and dimensions</li>
      <li>Route, bridges and access points</li>
      <li>Trailer type: flatbed or low-loader</li>
      <li>Securing and lifting method</li>
      <li>Permit and escort needs</li>
     </ul>
     <h2 id="s3">One coordinator for the whole move</h2>
     <p>A single coordinator keeps the survey, the trailer, the schedule and the unloading in step, so the move is not stopped by a surprise on the road.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Special Handling Cargo" data-text="special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo" href="/en/article-special-handling"><img src="/images/special-handling-kendaraan-emas.webp" alt="Special handling: moving gold, motorcycles and cars safely" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Special Handling Cargo</i>
       <h3>Special handling: moving gold, motorcycles and cars safely</h3>
       <p>Gold, motorcycles and cars each need different care. Here is how we secure them from pickup to handover.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Cargo" data-text="fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo" href="/en/article-fcl-vs-lcl"><img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="FCL vs LCL shipping: which cargo option fits your shipment?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Cargo</i>
       <h3>FCL vs LCL shipping: which cargo option fits your shipment?</h3>
       <p>Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Cargo" data-text="real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo" href="/en/article-cargo-tracking"><img src="/images/pelacakan-kargo-real-time.webp" alt="Real-time cargo tracking: how to keep deliveries on time" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Cargo</i>
       <h3>Real-time cargo tracking: how to keep deliveries on time</h3>
       <p>A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include.</p>
       <span>Read article →</span>
      </div></Link>
    </div>
    <Link className="btn" href="/en/news" style={{ marginTop: "36px" }}>Back to all articles</Link>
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
