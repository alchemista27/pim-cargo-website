import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Special handling: moving gold, motorcycles and cars safely | PIM Cargo",
};

export default function ArticleSpecialHandlingPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / Special Handling Cargo</p>
     <p className="eyebrow lt">Special Handling Cargo</p>
     <h1>Special handling: moving gold, motorcycles and cars safely</h1>
     <p className="lead">Gold, motorcycles and cars each need different care. Here is how we secure them from pickup to handover.</p>
    </div>
    <img src="/images/pexels-34539243.jpg" alt="Special handling: moving gold, motorcycles and cars safely" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">Three kinds of special cargo</a></li>
      <li><a href="#s2">Securing vehicles for the road</a></li>
      <li><a href="#s3">Agreeing security before pickup</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/#quote">Request a quote</Link>
     </div>
    </aside>
    <article className="prose">
     <h2 id="s1">Three kinds of special cargo</h2>
     <ul>
      <li>High-value goods such as gold, handled with agreed security</li>
      <li>Two-wheel vehicles such as motorcycles and scooters</li>
      <li>Four-wheel vehicles such as cars and small vehicles</li>
     </ul>
     <h2 id="s2">Securing vehicles for the road</h2>
     <p>Motorcycles and cars are tied down, protected and checked before and after loading, so they arrive as they left.</p>
     <h2 id="s3">Agreeing security before pickup</h2>
     <p>For gold and other high-value goods, we agree the handling and security arrangement, documents and handover with you before the truck moves.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Cargo" data-text="fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo" href="/article-fcl-vs-lcl"><img src="/images/pexels-27099093.jpg" alt="FCL vs LCL shipping: which cargo option fits your shipment?" /> 
      <div className="b">
       <i>Cargo</i>
       <h3>FCL vs LCL shipping: which cargo option fits your shipment?</h3>
       <p>Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Cargo" data-text="real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo" href="/article-cargo-tracking"><img src="/images/pexels-35501717.jpg" alt="Real-time cargo tracking: how to keep deliveries on time" /> 
      <div className="b">
       <i>Cargo</i>
       <h3>Real-time cargo tracking: how to keep deliveries on time</h3>
       <p>A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Dump Truck Rental" data-text="cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental" href="/article-cdd-vs-cdl"><img src="/images/pexels-36656998.jpg" alt="CDD or CDL dump truck rental: which class fits your project?" /> 
      <div className="b">
       <i>Dump Truck Rental</i>
       <h3>CDD or CDL dump truck rental: which class fits your project?</h3>
       <p>Tight site or long haul? Higher volume or shorter cycles? Choosing the right dump truck class saves time and money on site.</p>
       <span>Read article →</span>
      </div></Link>
    </div>
    <Link className="btn" href="/news" style={{ marginTop: "36px" }}>Back to all articles</Link>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <h2>Need a quote for your next move?</h2>
    <Link className="btn ghost big" href="/#quote">Request a quote</Link>
   </div>
  </section>
    </>
  );
}
