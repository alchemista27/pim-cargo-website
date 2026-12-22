import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { StatsCounter } from '@/components/StatsCounter';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/about",
  title: "Land freight built on precision and trust. | PIM Cargo",
  description: "From the start, we have run our own fleet, coordinated dispatch closely, and given every shipment one contact from pickup until delivery.",
  lang: 'en',
  image: "/images/armada-truk-jalan-tol-pim.webp",
  type: "website",
});

const PAGE_STATS = null;

export default function AboutEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/about"},{"name":"a>","path":"/about"},{"name":"About","path":"/about"}], 'en')} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / About</p>
     <p className="eyebrow lt">About PT Permata Indika Mandiri</p>
     <h1>Land freight built on precision and trust.</h1>
     <p className="lead">From the start, we have run our own fleet, coordinated dispatch closely, and given every shipment one contact from pickup until delivery.</p>
    </div>
    <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Freight truck on the highway" width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Who we are</p>
     <h2>A land logistics partner for businesses that cannot afford late shipments without warning.</h2>
     <p className="lead">PT Permata Indika Mandiri delivers overland freight across Indonesia. We handle box, refrigerated, flatbed and trailer loads, plus dedicated routes for customers on regular schedules.</p>
     <p>Every shipment is tracked from the start. If something goes wrong on the road, we tell you first, explain why, and share the latest ETA.</p>
    </div>
    <dl className="facts">
     <div>
      <dt>Legal form</dt>
      <dd>Limited liability company (PT)</dd>
     </div>
     <div>
      <dt>Services</dt>
      <dd>Land freight, dedicated, LTL and partial loads</dd>
     </div>
     <div>
      <dt>Coverage</dt>
      <dd>All of Indonesia</dd>
     </div>
     <div>
      <dt>Fleet types</dt>
      <dd>Box trucks (CDD/Fuso), refrigerated, trailers and flatbeds</dd>
     </div>
     <div>
      <dt>Operations</dt>
      <dd>Dispatch on standby 24 hours</dd>
     </div>
    </dl>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Our direction</p>
    <h2>What we work towards every day.</h2>
    <div className="vm">
     <div className="dark">
      <h3>Vision</h3>
      <p>To be Indonesia’s most dependable land freight partner, with punctuality and openness as our core measures.</p>
     </div>
     <div>
      <h3>Mission</h3>
      <ul>
       <li>Deliver on time, with status and ETA always kept up to date.</li>
       <li>Verify every pickup with a shipment PIN.</li>
       <li>Keep our fleet and drivers well maintained and disciplined on the road.</li>
      </ul>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Our values</p>
    <h2>Four principles we hold to on every shipment.</h2>
    <div className="vals">
     <div>
      <h4>On time</h4>
      <p>We plan pickup and delivery schedules honestly, then see them through to the end.</p>
     </div>
     <div>
      <h4>Transparent</h4>
      <p>Delays are explained with real reasons, never hidden.</p>
     </div>
     <div>
      <h4>Secure</h4>
      <p>Verified pickups, guarded cargo, and proof of delivery always available.</p>
     </div>
     <div>
      <h4>Close</h4>
      <p>One dedicated coordinator who knows your cargo and your needs.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec navy">
   <div className="wrap">
    <p className="eyebrow lt">Our capacity</p>
    <h2>Our own fleet, backed by vetted partners.</h2>
    <div className="band" style={{ marginTop: "40px" }}>
     <div>
      <b>Own fleet</b><span>Managed through central dispatch</span>
     </div>
     <div>
      <b>Fleet partners</b><span>Extra capacity on other routes</span>
     </div>
     <div>
      <b>Dispatch 24/7</b><span>On standby for every status change</span>
     </div>
     <div>
      <b>Proof of delivery</b><span>Signed receipt for every shipment</span>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Head office</p>
    <p className="lead" style={{ marginBottom: "40px" }}>Green Lake View Apartemen C1170, Jl. Dewi Sartika H. Sueb No. 28, RT 003/RW 001, Cipayung, Ciputat, Kota Tangerang Selatan, Banten</p>
    <p className="eyebrow">Legal information</p>
    <h2>Registered company, licensed to operate.</h2>
    <div className="legal-grid">
     <div>
      <h3>Company Registration</h3>
      <ul>
       <li>Deed of Establishment No. 11, 27 September 2017 (Notary Bahder Djohan Razak, S.H., Sp.N)</li>
       <li>Ministry of Law and Human Rights Decree No. AHU-0044497.AH.01.01.Tahun 2017, issued 9 October 2017</li>
       <li>Company Register No. AHU-0125458.AH.01.11.Tahun 2017, 9 October 2017</li>
      </ul>
     </div>
     <div>
      <h3>Business Licence (NIB)</h3>
      <ul>
       <li>NIB number: 0220505940015</li>
       <li>NPWP: 82.955.423.7-453.000</li>
      </ul>
     </div>
    </div>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <div>
     <h2>Are you looking for a reliable cargo shipping solution?</h2>
     <p className="cta-txt">We offer efficient, secure, and cost-effective cargo services to ensure your shipments reach their destination safely and on time. Let us handle your logistics needs with professionalism and care. Your cargo, our commitment!</p>
     <p className="cta-txt">Email: <a href="mailto:CS@permataindika.com">CS@permataindika.com</a></p>
    </div>
    <Link className="btn ghost big" href="/en#quote">Request a quote</Link>
   </div>
  </section>
    </>
  );
}
