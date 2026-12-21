import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Warehouse storage: keeping stock organised and easy to find | PIM Cargo",
};

export default function ArticleWarehouseStoragePage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/news">News</Link> / Warehouse Service</p>
     <p className="eyebrow lt">Warehouse Service</p>
     <h1>Warehouse storage: keeping stock organised and easy to find</h1>
     <p className="lead">When goods are easy to find, orders leave on time and fewer mistakes reach your customers.</p>
    </div>
    <img src="/images/pexels-4487363.jpg" alt="Warehouse storage: keeping stock organised and easy to find" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">Why organised storage saves time</a></li>
      <li><a href="#s2">What to look for in a storage partner</a></li>
      <li><a href="#s3">Connecting storage to delivery</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/#quote">Request a quote</Link>
     </div>
    </aside>
    <article className="prose">
     <h2 id="s1">Why organised storage saves time</h2>
     <p>When goods are easy to find, orders leave on time and fewer mistakes reach your customers.</p>
     <h2 id="s2">What to look for in a storage partner</h2>
     <ul>
      <li>Clear racking and pallet locations</li>
      <li>Stock records you can check</li>
      <li>Flexible storage periods</li>
      <li>Easy connection to outbound transport</li>
     </ul>
     <h2 id="s3">Connecting storage to delivery</h2>
     <p>Storage works best when it is planned with transport. Our trucks can collect from and deliver to the warehouse, so stock moves on the same schedule.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Lubricant Sales Agent" data-text="choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent" href="/article-lubricant"><img src="/images/pexels-38150961.jpg" alt="Choosing the right lubricant for your dump truck fleet" /> 
      <div className="b">
       <i>Lubricant Sales Agent</i>
       <h3>Choosing the right lubricant for your dump truck fleet</h3>
       <p>Each part of a dump truck runs on a different fluid. The right engine, hydraulic, gear and grease products protect the parts that work hardest.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Project Cargo" data-text="project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo" href="/article-project-cargo"><img src="/images/pexels-5961982.jpg" alt="Project cargo: planning the move of heavy equipment" /> 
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
