import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Dump truck rental, CDD and CDL. | PIM Cargo",
};

export default function DumpTruckRentalPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / Dump Truck Rental</p>
     <p className="eyebrow lt">Service 01 · Dump Truck Rental</p>
     <h1>Dump truck rental, CDD and CDL.</h1>
     <p className="lead">Dump trucks for earthwork, quarry haulage and construction projects, in CDD and CDL classes.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/#quote">Request a quote</Link><Link className="btn ghost big" href="/services">All services</Link>
     </div>
    </div>
    <img src="/images/pexels-36656998.jpg" alt="Dump truck rental, CDD and CDL." />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>The right dump truck class for your site and volume.</h2>
     <p className="lead">CDD trucks suit tighter sites and shorter hauls. CDL trucks carry larger volumes over longer distances. We match the class to your project and quote it clearly.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>CDD dump trucks for tight sites and shorter hauls</li>
      <li>CDL dump trucks for larger volumes</li>
      <li>Daily, weekly and project-based rental</li>
      <li>Drivers available on request</li>
      <li>Each truck checked before handover</li>
      <li>Rates quoted per project, in writing</li>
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
      <h4>CDD class</h4>
      <p>Compact and manoeuvrable for tight sites.</p>
     </div>
     <div>
      <h4>CDL class</h4>
      <p>Higher capacity for longer hauls.</p>
     </div>
     <div>
      <h4>Flexible terms</h4>
      <p>Daily, weekly or for the whole project.</p>
     </div>
     <div>
      <h4>Ready to work</h4>
      <p>Checked and delivered to your site.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img className="banner" src="/images/pexels-36506004.jpg" alt="Dump Truck Rental" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Tell us your project</h4>
      <p>Site, material, volume and distance.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Choose class</h4>
      <p>CDD or CDL, and the rental length.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Confirm rate</h4>
      <p>A written quote before any truck moves.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Delivery to site</h4>
      <p>Trucks arrive ready to work.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about dump truck rental.</h2>
     <a className="btn" href="tel:+6281111927989">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>Which class should I choose?</summary>
      <p>CDD for tighter sites and shorter hauls, CDL for larger volumes and longer distances.</p>
     </details>
     <details>
      <summary>Can you provide drivers?</summary>
      <p>Yes, drivers are available on request. Let us know when you book.</p>
     </details>
     <details>
      <summary>Is there a minimum rental period?</summary>
      <p>It depends on the project. Daily, weekly and project-based terms are available.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/box-rental"><i>02</i> 
      <h3>Box Rental</h3> 
      <p>Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.</p> 
      <em>→</em></Link><Link className="svc" href="/refrigerated-rental"><i>03</i> 
      <h3>Refrigerated Rental</h3> 
      <p>Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.</p> 
      <em>→</em></Link><Link className="svc" href="/relocation-service"><i>04</i> 
      <h3>Relocation Service</h3> 
      <p>Planned moves of offices, equipment and stock between sites, from packing to placement.</p> 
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
