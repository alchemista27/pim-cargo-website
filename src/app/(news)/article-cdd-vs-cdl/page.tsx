import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "CDD or CDL dump truck rental: which class fits your project? | PIM Cargo",
};

export default function ArticleCddVsCdlPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / Dump Truck Rental</p>
     <p className="eyebrow lt">Dump Truck Rental</p>
     <h1>CDD or CDL dump truck rental: which class fits your project?</h1>
     <p className="lead">Tight site or long haul? Higher volume or shorter cycles? Choosing the right dump truck class saves time and money on site.</p>
    </div>
    <img src="/images/pexels-36656998.jpg" alt="CDD or CDL dump truck rental: which class fits your project?" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">Start with your site and your load</a></li>
      <li><a href="#s2">The two classes we rent</a></li>
      <li><a href="#s3">What to check before you book</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/#quote">Request a quote</Link>
     </div>
    </aside>
    <article className="prose">
     <h2 id="s1">Start with your site and your load</h2>
     <p>The right dump truck depends on three things: how easily the truck can reach your site, how much material you move each trip, and how far it travels.</p>
     <h2 id="s2">The two classes we rent</h2>
     <p>We rent dump trucks in CDD and CDL classes. Our team confirms the exact specification of each class for your project before you book, so the truck that arrives fits your site.</p>
     <h2 id="s3">What to check before you book</h2>
     <ul>
      <li>Site access and turning space</li>
      <li>Material type and volume per trip</li>
      <li>Distance and number of trips per day</li>
      <li>Rental length: daily, weekly or the whole project</li>
     </ul>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Box Rental" data-text="box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental" href="/article-box-rental"><img src="/images/pexels-29399463.jpg" alt="Box rental: when a closed body is the right choice" /> 
      <div className="b">
       <i>Box Rental</i>
       <h3>Box rental: when a closed body is the right choice</h3>
       <p>A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Refrigerated Rental" data-text="refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental" href="/article-refrigerated-rental"><img src="/images/pexels-27099094.jpg" alt="Refrigerated box truck rental: keeping temperature-sensitive cargo in range" /> 
      <div className="b">
       <i>Refrigerated Rental</i>
       <h3>Refrigerated box truck rental: keeping temperature-sensitive cargo in range</h3>
       <p>For food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Relocation Service" data-text="office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service" href="/article-office-relocation"><img src="/images/pexels-7218678.jpg" alt="Office relocation: how to plan a move without losing a day" /> 
      <div className="b">
       <i>Relocation Service</i>
       <h3>Office relocation: how to plan a move without losing a day</h3>
       <p>A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department.</p>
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
