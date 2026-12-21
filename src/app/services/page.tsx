import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Nine services, one accountable partner. | PIM Cargo",
};

export default function ServicesPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / Services</p>
     <p className="eyebrow lt">Our services</p>
     <h1>Nine services, one accountable partner.</h1>
     <p className="lead">From land cargo and special handling to rentals, relocation, warehousing and lubricants, PT Permata Indika Mandiri covers what your business moves and maintains.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Request a quote</Link><Link className="btn ghost big" href="/services">All services</Link>
     </div>
    </div>
    <img src="/images/pexels-40650628.jpg" alt="Nine services, one accountable partner." />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Choose a service</p>
    <h2>Pick the service you need, see what is included.</h2>
    <div className="sgrid">
     <Link className="scard" href="/dump-truck-rental"><img src="/images/pexels-36656998.jpg" alt="Dump Truck Rental" /> 
      <div className="b">
       <i>01</i>
       <h3>Dump Truck Rental</h3>
       <p>CDD and CDL dump trucks for earthwork, haulage and construction projects.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/box-rental"><img src="/images/pexels-29399463.jpg" alt="Box Rental" /> 
      <div className="b">
       <i>02</i>
       <h3>Box Rental</h3>
       <p>Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/refrigerated-rental"><img src="/images/pexels-27099094.jpg" alt="Refrigerated Rental" /> 
      <div className="b">
       <i>03</i>
       <h3>Refrigerated Rental</h3>
       <p>Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/relocation-service"><img src="/images/pexels-7217856.jpg" alt="Relocation Service" /> 
      <div className="b">
       <i>04</i>
       <h3>Relocation Service</h3>
       <p>Planned moves of offices, equipment and stock between sites, from packing to placement.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/warehouse-service"><img src="/images/pexels-12706241.jpg" alt="Warehouse Service" /> 
      <div className="b">
       <i>05</i>
       <h3>Warehouse Service</h3>
       <p>Storage, handling and stock movement support, with stock records you can check.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/lubricant-sales-agent"><img src="/images/pexels-9381034.jpg" alt="Lubricant Sales Agent" /> 
      <div className="b">
       <i>06</i>
       <h3>Lubricant Sales Agent</h3>
       <p>Engine, hydraulic and gear lubricants supplied for dump truck fleets, with scheduled reorders.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/cargo"><img src="/images/pexels-40650628.jpg" alt="Cargo" /> 
      <div className="b">
       <i>07</i>
       <h3>Cargo</h3>
       <p>Land freight on our own fleet, with dispatch that keeps you updated from pickup to delivery.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/project-cargo"><img src="/images/pexels-38095094.jpg" alt="Project Cargo" /> 
      <div className="b">
       <i>08</i>
       <h3>Project Cargo</h3>
       <p>Heavy and oversized loads for construction, mining and industrial projects, planned step by step.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/special-handling-cargo"><img src="/images/pexels-8442325.jpg" alt="Special Handling Cargo" /> 
      <div className="b">
       <i>09</i>
       <h3>Special Handling Cargo</h3>
       <p>Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.</p>
       <span>View details →</span>
      </div></Link>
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
