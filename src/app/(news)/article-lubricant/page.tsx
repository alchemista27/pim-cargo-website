import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Choosing the right lubricant for your dump truck fleet | PIM Cargo",
};

export default function ArticleLubricantPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / Lubricant Sales Agent</p>
     <p className="eyebrow lt">Lubricant Sales Agent</p>
     <h1>Choosing the right lubricant for your dump truck fleet</h1>
     <p className="lead">Each part of a dump truck runs on a different fluid. The right engine, hydraulic, gear and grease products protect the parts that work hardest.</p>
    </div>
    <img src="/images/pexels-38150961.jpg" alt="Choosing the right lubricant for your dump truck fleet" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">Why the right oil matters</a></li>
      <li><a href="#s2">What a fleet needs</a></li>
      <li><a href="#s3">Buy in drums or bulk, on a schedule</a></li>
      <li><a href="#s4">Tell us your fleet</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/#quote">Request a quote</Link>
     </div>
    </aside>
    <article className="prose">
     <h2 id="s1">Why the right oil matters</h2>
     <p>Each part of a dump truck runs on a different fluid. Using the right engine oil, hydraulic oil, gear oil and grease protects the parts that work hardest, every day.</p>
     <h2 id="s2">What a fleet needs</h2>
     <ul>
      <li>Engine oil for diesel dump truck engines</li>
      <li>Hydraulic oil for tipper and hoist systems</li>
      <li>Gear and transmission fluids</li>
      <li>Grease for chassis and pivot points</li>
     </ul>
     <h2 id="s3">Buy in drums or bulk, on a schedule</h2>
     <p>We supply by the drum and in bulk, and can set up scheduled reorders so your fleet is never short.</p>
     <h2 id="s4">Tell us your fleet</h2>
     <p>Share your truck models and the oil you use now. We will recommend products that suit your fleet and confirm the choice before you order.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Project Cargo" data-text="project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo" href="/article-project-cargo"><img src="/images/pexels-5961982.jpg" alt="Project cargo: planning the move of heavy equipment" /> 
      <div className="b">
       <i>Project Cargo</i>
       <h3>Project cargo: planning the move of heavy equipment</h3>
       <p>Heavy equipment does not fit a standard truck. Route survey, trailer choice and a single coordinator make the difference.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Special Handling Cargo" data-text="special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo" href="/article-special-handling"><img src="/images/pexels-34539243.jpg" alt="Special handling: moving gold, motorcycles and cars safely" /> 
      <div className="b">
       <i>Special Handling Cargo</i>
       <h3>Special handling: moving gold, motorcycles and cars safely</h3>
       <p>Gold, motorcycles and cars each need different care. Here is how we secure them from pickup to handover.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Cargo" data-text="fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo" href="/article-fcl-vs-lcl"><img src="/images/pexels-27099093.jpg" alt="FCL vs LCL shipping: which cargo option fits your shipment?" /> 
      <div className="b">
       <i>Cargo</i>
       <h3>FCL vs LCL shipping: which cargo option fits your shipment?</h3>
       <p>Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer.</p>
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
