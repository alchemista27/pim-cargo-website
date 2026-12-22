import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-fcl-vs-lcl",
  title: "FCL vs LCL shipping: which cargo option fits your shipment? | PIM Cargo",
  description: "Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer.",
  lang: 'en',
  image: "/images/pengiriman-kargo-fcl-lcl.webp",
  type: "article",
});

export default function ArticleFclVsLclEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-fcl-vs-lcl"},{"name":"a>","path":"/article-fcl-vs-lcl"},{"name":"News<","path":"/article-fcl-vs-lcl"},{"name":"a>","path":"/article-fcl-vs-lcl"},{"name":"Cargo","path":"/article-fcl-vs-lcl"}], 'en')} />
      <JsonLd data={buildArticleSchema({ headline: "FCL vs LCL shipping: which cargo option fits your shipment?", description: "Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer.", path: "/article-fcl-vs-lcl", lang: 'en', image: "/images/pengiriman-kargo-fcl-lcl.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/news">News</Link> / Cargo</p>
     <p className="eyebrow lt">Cargo</p>
     <h1>FCL vs LCL shipping: which cargo option fits your shipment?</h1>
     <p className="lead">Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer.</p>
    </div>
    <img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="FCL vs LCL shipping: which cargo option fits your shipment?" width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">What the two terms mean</a></li>
      <li><a href="#s2">FCL and LCL side by side</a></li>
      <li><a href="#s3">How to decide</a></li>
      <li><a href="#s4">Where the land leg fits in</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/en#quote">Request a quote</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/en/cargo" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Explore Cargo Service →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">What the two terms mean</h2>
     <p>FCL stands for full container load. You pay for a whole container, and it is yours alone: your goods go in, the container is sealed, and it goes straight to its destination.</p>
     <p>LCL stands for less than container load. Your cargo shares a container with goods from other shippers. It is consolidated at the origin, split at the destination, and you pay for the space your cargo takes up.</p>
     <h2 id="s2">FCL and LCL side by side</h2>
     <div className="tblw">
      <table className="tbl">
       <thead>
        <tr>
         <th></th>
         <th>FCL (full container)</th>
         <th>LCL (shared container)</th>
        </tr>
       </thead>
       <tbody>
        <tr>
         <th>Best for</th>
         <td>Large, steady volumes</td>
         <td>Smaller or irregular volumes</td>
        </tr>
        <tr>
         <th>Cost basis</th>
         <td>The whole container, however full</td>
         <td>The space or weight your cargo uses</td>
        </tr>
        <tr>
         <th>Transit time</th>
         <td>Usually faster, with no consolidation stops</td>
         <td>Often slower, as cargo waits to be consolidated and split</td>
        </tr>
        <tr>
         <th>Handling</th>
         <td>Loaded and sealed once</td>
         <td>Handled more times at the terminals</td>
        </tr>
        <tr>
         <th>Control</th>
         <td>You decide how the container is loaded and sealed</td>
         <td>Less control over the shared space</td>
        </tr>
        <tr>
         <th>Damage risk</th>
         <td>Lower, since the container is not opened on the way</td>
         <td>Higher, so packing and labelling matter more</td>
        </tr>
       </tbody>
      </table>
     </div>
     <h2 id="s3">How to decide</h2>
     <p>Start with how much cargo you have. When a shipment fills most of a container, FCL usually works out cheaper per unit. When it fills only part of one, LCL usually saves you money.</p>
     <p>Then look at timing. If the goods are needed on a fixed date, FCL avoids the waiting that comes with consolidation.</p>
     <ul>
      <li>Ship most of a container every time? Choose FCL.</li>
      <li>Ship part of a container, irregularly? Choose LCL.</li>
      <li>Time-critical or fragile goods? Lean towards FCL.</li>
     </ul>
     <h2 id="s4">Where the land leg fits in</h2>
     <p>Every container journey starts or ends with a truck: from your warehouse to the port or depot, and from the port to the final address.</p>
     <p>That land leg is where PIM works. Our box and flatbed trucks handle pickup and delivery, with each pickup verified by a shipment PIN and status updates at every stage.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Cargo" data-text="real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo" href="/en/article-cargo-tracking"><img src="/images/pelacakan-kargo-real-time.webp" alt="Real-time cargo tracking: how to keep deliveries on time" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Cargo</i>
       <h3>Real-time cargo tracking: how to keep deliveries on time</h3>
       <p>A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Dump Truck Rental" data-text="cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental" href="/en/article-cdd-vs-cdl"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="CDD or CDL dump truck rental: which class fits your project?" width={1200} height={800} loading="lazy" decoding="async" /> 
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
