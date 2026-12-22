import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Project cargo for heavy and oversized loads. | PIM Cargo",
};

export default function ProjectCargoPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / Project Cargo</p>
     <p className="eyebrow lt">Service 08 · Project Cargo</p>
     <h1>Project cargo for heavy and oversized loads.</h1>
     <p className="lead">Heavy and oversized equipment moved for construction, mining and industrial projects, planned from route survey to unloading.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Request a quote</Link><Link className="btn ghost big" href="/services">All services</Link>
     </div>
    </div>
    <img src="/images/pexels-38095094.jpg" alt="Project cargo for heavy and oversized loads." />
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
    <img className="banner" src="/images/pexels-5961982.jpg" alt="Project Cargo" />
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
     <a className="btn" href="tel:+6281111927989">Call 0811-1192-7989</a>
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
     <Link className="svc" href="/special-handling-cargo"><i>09</i> 
      <h3>Special Handling Cargo</h3> 
      <p>Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.</p> 
      <em>→</em></Link><Link className="svc" href="/dump-truck-rental"><i>01</i> 
      <h3>Dump Truck Rental</h3> 
      <p>CDD and CDL dump trucks for earthwork, haulage and construction projects.</p> 
      <em>→</em></Link><Link className="svc" href="/box-rental"><i>02</i> 
      <h3>Box Rental</h3> 
      <p>Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.</p> 
      <em>→</em></Link>
    </div>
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
