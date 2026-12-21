import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Refrigerated box truck rental: keeping temperature-sensitive cargo in range | PIM Cargo",
};

export default function ArticleRefrigeratedRentalPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / Refrigerated Rental</p>
     <p className="eyebrow lt">Refrigerated Rental</p>
     <h1>Refrigerated box truck rental: keeping temperature-sensitive cargo in range</h1>
     <p className="lead">For food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range.</p>
    </div>
    <img src="/images/pexels-27099094.jpg" alt="Refrigerated box truck rental: keeping temperature-sensitive cargo in range" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">What a temperature log records</a></li>
      <li><a href="#s2">Refrigerated or non-refrigerated?</a></li>
      <li><a href="#s3">What to confirm before you rent</a></li>
      <li><a href="#s4">Why the log matters to your receiver</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/#quote">Request a quote</Link>
     </div>
    </aside>
    <article className="prose">
     <h2 id="s1">What a temperature log records</h2>
     <p>A temperature log shows how the cargo was kept during transport: the set point, the readings along the route, and any moments the temperature moved outside its range.</p>
     <h2 id="s2">Refrigerated or non-refrigerated?</h2>
     <p>A non-refrigerated box truck is enough for palletised and packaged goods that do not need temperature control. Choose a refrigerated box truck when your goods must stay within a set range from loading to delivery.</p>
     <h2 id="s3">What to confirm before you rent</h2>
     <ul>
      <li>The set-point temperature you need, before loading</li>
      <li>Rental length and pickup point</li>
      <li>Whether you need a driver with the truck</li>
      <li>How temperature readings will be shared during the trip</li>
     </ul>
     <h2 id="s4">Why the log matters to your receiver</h2>
     <p>For food, medicine or other sensitive goods, the log is the evidence your receiver needs to show the cargo stayed within the agreed range.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Relocation Service" data-text="office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service" href="/article-office-relocation"><img src="/images/pexels-7218678.jpg" alt="Office relocation: how to plan a move without losing a day" /> 
      <div className="b">
       <i>Relocation Service</i>
       <h3>Office relocation: how to plan a move without losing a day</h3>
       <p>A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Warehouse Service" data-text="warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service" href="/article-warehouse-storage"><img src="/images/pexels-4487363.jpg" alt="Warehouse storage: keeping stock organised and easy to find" /> 
      <div className="b">
       <i>Warehouse Service</i>
       <h3>Warehouse storage: keeping stock organised and easy to find</h3>
       <p>When goods are easy to find, orders leave on time and fewer mistakes reach your customers.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Lubricant Sales Agent" data-text="choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent" href="/article-lubricant"><img src="/images/pexels-38150961.jpg" alt="Choosing the right lubricant for your dump truck fleet" /> 
      <div className="b">
       <i>Lubricant Sales Agent</i>
       <h3>Choosing the right lubricant for your dump truck fleet</h3>
       <p>Each part of a dump truck runs on a different fluid. The right engine, hydraulic, gear and grease products protect the parts that work hardest.</p>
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
