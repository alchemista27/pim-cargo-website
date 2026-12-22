import Link from 'next/link';
import type { Metadata } from 'next';
import { HomeServicesPager } from '@/components/HomeServicesPager';
import { JsonLd } from '@/components/JsonLd';
import { PopularRoutesSection } from '@/components/PopularRoutesSection';
import { QuickEstimateForm } from '@/components/QuickEstimateForm';
import { QuoteForm } from '@/components/QuoteForm';
import { StatsCounter } from '@/components/StatsCounter';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: "PIM Cargo - a sturdy, trusted land freight company",
  description: "PT Permata Indika Mandiri delivers overland freight with its own fleet, proactive journey updates, and one contact who looks after your cargo from pickup until it is received.",
  lang: 'en',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

const PAGE_STATS = [
  {
    "value": 98,
    "suffix": "%",
    "label": "On-time"
  },
  {
    "value": 240,
    "suffix": "+",
    "label": "Own fleet"
  },
  {
    "value": 24,
    "suffix": "/7",
    "label": "Dispatch on standby"
  },
  {
    "value": 12,
    "suffix": "M",
    "label": "Km driven per year"
  }
];

export default function HomeEnPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema([{"question":"What do I need to request a quote?","answer":"Origin, destination, type of goods, weight and pickup date. Final rates are confirmed once our team has reviewed the cargo."},{"question":"Does PIM use partner fleets?","answer":"Yes, vetted partners are used to add routes and capacity when needed."},{"question":"How do I verify the driver before cargo is handed over?","answer":"Match the driver’s ID with the shipment PIN we send you before pickup."},{"question":"Can you help determine the LTL class?","answer":"Yes. Send us the dimensions, weight and packaging, and we will help you work it out."},{"question":"What extra charges might apply?","answer":"Waiting time, special loading and unloading, and restricted access may incur charges. All of them are listed in the quote."}])} />
      <section className="hero">
   <div className="wrap hero-in">
    <div>
     <p className="eyebrow">Land freight · All of Indonesia</p>
     <h1>Your shipments arrive on time, without the drama.</h1>
     <p className="lead">PT Permata Indika Mandiri delivers overland freight with its own fleet, proactive journey updates, and one contact who looks after your cargo from pickup until it is received.</p>
     <div className="row">
      <a className="btn cta-b big" href="#quote">Request a quote</a><Link className="btn ghost big" href="/en/services">View our routes</Link>
     </div>
    </div>
    <QuickEstimateForm />
   </div>
  </section>
  <section className="strip">
   <p>Trusted by businesses that keep supply chains moving</p>
   <div className="marq">
    <div className="track">
     <span>Nusantara Pangan</span><span>Bina Konstruksi</span><span>Samudra Retail</span><span>Karya Baja</span><span>Tani Makmur</span><span>Arunika Farma</span><span>Nusantara Pangan</span><span>Bina Konstruksi</span><span>Samudra Retail</span><span>Karya Baja</span><span>Tani Makmur</span><span>Arunika Farma</span>
    </div>
   </div>
  </section>
  <section id="about" className="sec">
   <div className="wrap two">
    <div className="imgs">
     <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Trucks on the highway" width={1200} height={800} loading="lazy" decoding="async" /> <Link className="film" href="/en/about"><b>▶</b><span>Ride along: Jakarta–Surabaya<small>2-minute video</small></span></Link>
    </div>
    <div>
     <p className="eyebrow">About PIM</p>
     <h2>Land freight built around your cargo.</h2>
     <p className="lead">We run our own fleet with coordinated dispatch, status updates you can act on right away, and pickup verification with a unique PIN for every shipment.</p>
     <Link className="btn" href="/en/about">Learn more about us</Link>
    </div>
   </div>
   <StatsCounter items={PAGE_STATS} />
   </section>
  <section id="services" className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Services</p>
    <h2>Our services, one accountable partner.</h2>
    <HomeServicesPager />
    <Link className="btn" href="/en/services" style={{ marginTop: "36px" }}>See all services</Link>
   </div>
  </section>
  <section className="sec">
   <div className="wrap two rev">
    <div>
     <p className="eyebrow">Why choose PIM</p>
     <h2>If something goes wrong, you hear it from us first.</h2>
     <ul className="why">
      <li><b>One dedicated coordinator</b>From quote to delivery.</li>
      <li><b>Status &amp; ETA alerts</b>No need to keep calling us.</li>
      <li><b>Verified pickups</b>We confirm the driver and pickup details match.</li>
     </ul>
    </div>
    <div className="imgs two-i">
     <img src="/images/petugas-dispatch-pim-cargo.webp" alt="Dispatch officer" width={1200} height={675} loading="lazy" decoding="async" /><img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="Trailer at the loading dock" width={1200} height={800} loading="lazy" decoding="async" />
    </div>
   </div>
  </section>
  <section id="how" className="sec alt">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From quote to proof of delivery in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Share details</h4>
      <p>Origin, destination, cargo details and dates.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Review estimate</h4>
      <p>See the price range and fleet options.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Confirm</h4>
      <p>Agree on rate, pickup time and fleet with our team.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Track</h4>
      <p>Follow updates until arrival and receive proof of delivery.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Tracking</p>
     <h2>Delays get explained, not hidden.</h2>
     <p className="lead">Every shipment shows pickup and delivery stages, the reason for any delay, the latest ETA, and signed proof of delivery.</p>
     <Link className="btn" href="/en/services">Explore our services</Link>
    </div>
    <div className="card track-card">
     <div className="th">
      <b>Shipment PIM-4821</b><span>Jakarta → Surabaya</span>
     </div>
     <div className="late">Delayed about 3 hours due to bad weather</div>
     <p className="eta">New ETA: Wednesday 18:30 · Recipient has been notified</p>
     <ol className="tl">
      <li className="done">Picked up</li>
      <li className="done">In transit</li>
      <li>Out for delivery</li>
      <li className="muted">Proof of delivery to follow</li>
     </ol>
    </div>
   </div>
  </section>
  <section id="stories" className="sec navy">
   <div className="wrap">
    <p className="eyebrow lt">Testimonials</p>
    <h2>What our customers say.</h2>
    <div className="grid4">
     <figure>
      <img src="/images/testimoni-koordinator-pengiriman.webp" alt="Shipping coordinator reviewing shipment schedule" width={534} height={800} loading="lazy" decoding="async" />
      <blockquote>“The ETA is always clear, every time.”</blockquote>
      <figcaption>Shipping coordinator</figcaption>
     </figure>
     <figure>
      <img src="/images/testimoni-manajer-cold-chain.webp" alt="Cold-chain manager inspecting warehouse temperature" width={533} height={800} loading="lazy" decoding="async" />
      <blockquote>“They flagged a cold-chain issue before we even asked.”</blockquote>
      <figcaption>Cold-chain manager</figcaption>
     </figure>
     <figure>
      <img src="/images/testimoni-direktur-logistik.webp" alt="Logistics director standing in distribution center" width={533} height={800} loading="lazy" decoding="async" />
      <blockquote>“One contact for all our mixed loads.”</blockquote>
      <figcaption>Logistics director</figcaption>
     </figure>
     <figure>
      <img src="/images/testimoni-supervisor-gudang.webp" alt="Warehouse supervisor checking cargo inventory" width={800} height={533} loading="lazy" decoding="async" />
      <blockquote>“Fast updates whenever our receiving schedule changed.”</blockquote>
      <figcaption>Warehouse supervisor</figcaption>
     </figure>
    </div>
   </div>
  </section>
  <section id="faq" className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Frequently asked questions.</h2>
     <p className="lead">Need an answer now?</p>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq">
     <details open>
      <summary>What do I need to request a quote?</summary>
      <p>Origin, destination, type of goods, weight and pickup date. Final rates are confirmed once our team has reviewed the cargo.</p>
     </details>
     <details>
      <summary>Does PIM use partner fleets?</summary>
      <p>Yes, vetted partners are used to add routes and capacity when needed.</p>
     </details>
     <details>
      <summary>How do I verify the driver before cargo is handed over?</summary>
      <p>Match the driver’s ID with the shipment PIN we send you before pickup.</p>
     </details>
     <details>
      <summary>Can you help determine the LTL class?</summary>
      <p>Yes. Send us the dimensions, weight and packaging, and we will help you work it out.</p>
     </details>
     <details>
      <summary>What extra charges might apply?</summary>
      <p>Waiting time, special loading and unloading, and restricted access may incur charges. All of them are listed in the quote.</p>
     </details>
    </div>
   </div>
  </section>
  <section id="quote" className="cta">
   <div className="wrap cta-in">
    <div>
     <h2>Are you looking for a reliable cargo shipping solution?</h2>
     <p>We offer efficient, secure, and cost-effective cargo services to ensure your shipments reach their destination safely and on time. Let us handle your logistics needs with professionalism and care. Your cargo, our commitment!</p>
     <p>Email: <a href="mailto:CS@permataindika.com">CS@permataindika.com</a></p>
    </div>
    <QuoteForm />
   </div>
  </section>
  <PopularRoutesSection lang="en" />
  <section id="guides" className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Guides &amp; news</p>
    <h2>Practical insights on shipping.</h2>
    <div className="grid3 posts">
     <Link href="/en/article-fcl-vs-lcl"><img src="/images/pengiriman-kargo-fcl-lcl.webp" alt="FCL vs LCL shipping: which cargo option fits your shipment?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <h3>FCL vs LCL shipping: which cargo option fits your shipment?</h3> 
      <span>Read article →</span></Link><Link href="/en/article-cdd-vs-cdl"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="CDD or CDL dump truck rental: which class fits your project?" width={1200} height={800} loading="lazy" decoding="async" /> 
      <h3>CDD or CDL dump truck rental: which class fits your project?</h3> 
      <span>Read article →</span></Link><Link href="/en/article-special-handling"><img src="/images/special-handling-kendaraan-emas.webp" alt="Special handling: moving gold, motorcycles and cars safely" width={1200} height={900} loading="lazy" decoding="async" /> 
      <h3>Special handling: moving gold, motorcycles and cars safely</h3> 
      <span>Read article →</span></Link>
    </div>
    <Link className="btn" href="/en/news" style={{ marginTop: "36px" }}>See all guides</Link>
   </div>
  </section>
    </>
  );
}
