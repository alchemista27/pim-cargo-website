import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-cargo-tracking",
  title: "Real-time cargo tracking: how to keep deliveries on time | PIM Cargo",
  description: "A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include.",
  lang: 'en',
  image: "/images/pelacakan-kargo-real-time.webp",
  type: "article",
});

export default function ArticleCargoTrackingEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-cargo-tracking"},{"name":"a>","path":"/article-cargo-tracking"},{"name":"News<","path":"/article-cargo-tracking"},{"name":"a>","path":"/article-cargo-tracking"},{"name":"Cargo","path":"/article-cargo-tracking"}], 'en')} />
      <JsonLd data={buildArticleSchema({ headline: "Real-time cargo tracking: how to keep deliveries on time", description: "A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include.", path: "/article-cargo-tracking", lang: 'en', image: "/images/pelacakan-kargo-real-time.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/news">News</Link> / Cargo</p>
     <p className="eyebrow lt">Cargo</p>
     <h1>Real-time cargo tracking: how to keep deliveries on time</h1>
     <p className="lead">A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include.</p>
    </div>
    <img src="/images/pelacakan-kargo-real-time.webp" alt="Real-time cargo tracking: how to keep deliveries on time" width={1200} height={900} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">Why timing needs visibility</a></li>
      <li><a href="#s2">What a good update contains</a></li>
      <li><a href="#s3">How PIM keeps you informed</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/en#quote">Request a quote</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/en/cargo" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Explore Cargo Service →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Why timing needs visibility</h2>
     <p>A late shipment is rarely the real problem. Not knowing about it is. Real-time tracking turns a surprise into a plan you can act on.</p>
     <h2 id="s2">What a good update contains</h2>
     <ul>
      <li>The current stage: picked up, in transit or out for delivery</li>
      <li>A revised ETA when the plan changes</li>
      <li>The reason for any delay, in plain words</li>
      <li>Proof of delivery, signed when the cargo arrives</li>
     </ul>
     <h2 id="s3">How PIM keeps you informed</h2>
     <p>Every PIM cargo shipment has one coordinator and status updates at each stage. If weather or traffic changes the plan, we tell you first and share the new ETA.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Dump Truck Rental" data-text="cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental" href="/en/article-cdd-vs-cdl"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="CDD or CDL dump truck rental: which class fits your project?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Dump Truck Rental</i>
       <h3>CDD or CDL dump truck rental: which class fits your project?</h3>
       <p>Tight site or long haul? Higher volume or shorter cycles? Choosing the right dump truck class saves time and money on site.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Box Rental" data-text="box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental" href="/en/article-box-rental"><img src="/images/sewa-truk-box-tertutup.webp" alt="Box rental: when a closed body is the right choice" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Box Rental</i>
       <h3>Box rental: when a closed body is the right choice</h3>
       <p>A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Refrigerated Rental" data-text="refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental" href="/en/article-refrigerated-rental"><img src="/images/sewa-truk-pendingin-reefer.webp" alt="Refrigerated box truck rental: keeping temperature-sensitive cargo in range" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Refrigerated Rental</i>
       <h3>Refrigerated box truck rental: keeping temperature-sensitive cargo in range</h3>
       <p>For food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range.</p>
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
