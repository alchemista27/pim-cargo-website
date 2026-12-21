import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Box rental: when a closed body is the right choice | PIM Cargo",
};

export default function ArticleBoxRentalPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / Box Rental</p>
     <p className="eyebrow lt">Box Rental</p>
     <h1>Box rental: when a closed body is the right choice</h1>
     <p className="lead">A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load.</p>
    </div>
    <img src="/images/pexels-29399463.jpg" alt="Box rental: when a closed body is the right choice" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">When a closed box makes sense</a></li>
      <li><a href="#s2">Choosing the box size</a></li>
      <li><a href="#s3">Before you rent</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/#quote">Request a quote</Link>
     </div>
    </aside>
    <article className="prose">
     <h2 id="s1">When a closed box makes sense</h2>
     <p>A non-refrigerated box truck keeps rain, dust and handling damage away from palletised and packaged goods. It is the everyday choice for dry cargo.</p>
     <h2 id="s2">Choosing the box size</h2>
     <ul>
      <li>Count pallets and stack height first</li>
      <li>Check the door width for loading</li>
      <li>Plan the number of trips for your volume</li>
      <li>Confirm the rental length</li>
     </ul>
     <h2 id="s3">Before you rent</h2>
     <p>Tell us what you are moving and when. We will confirm the truck and the rate in writing before you book.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Refrigerated Rental" data-text="refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental" href="/article-refrigerated-rental"><img src="/images/pexels-27099094.jpg" alt="Refrigerated box truck rental: keeping temperature-sensitive cargo in range" /> 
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
      </div></Link><Link className="scard item" data-cat="Warehouse Service" data-text="warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service" href="/article-warehouse-storage"><img src="/images/pexels-4487363.jpg" alt="Warehouse storage: keeping stock organised and easy to find" /> 
      <div className="b">
       <i>Warehouse Service</i>
       <h3>Warehouse storage: keeping stock organised and easy to find</h3>
       <p>When goods are easy to find, orders leave on time and fewer mistakes reach your customers.</p>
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
