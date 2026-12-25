import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PopularRoutesSection } from '@/components/PopularRoutesSection';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/services",
  title: "Nine services, one accountable partner. | PIM Cargo",
  description: "From land cargo and special handling to rentals, relocation, warehousing and lubricants, PT Permata Indika Mandiri covers what your business moves and maintains.",
  lang: 'en',
  image: "/images/armada-truk-jalan-tol-pim.webp",
  type: "website",
});

export default function ServicesEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/services"},{"name":"a>","path":"/services"},{"name":"Services","path":"/services"}], 'en')} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / Services</p>
     <p className="eyebrow lt">Our services</p>
     <h1>Nine services, one accountable partner.</h1>
     <p className="lead">From land cargo and special handling to rentals, relocation, warehousing and lubricants, PT Permata Indika Mandiri covers what your business moves and maintains.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Nine services, one accountable partner." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Choose a service</p>
    <h2>Pick the service you need, see what is included.</h2>
    <div className="sgrid">
     <Link className="scard" href="/en/dump-truck-rental"><img src="/images/sewa-dump-truck-cdd-cdl.webp" alt="Dump Truck Rental" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>01</i>
       <h3>Dump Truck Rental</h3>
       <p>CDD and CDL dump trucks for earthwork, haulage and construction projects.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/box-rental"><img src="/images/foto-revisi-box-rental.webp" alt="Box truck for Box Rental" width={1200} height={717} loading="lazy" decoding="async" />
      <div className="b">
       <i>02</i>
       <h3>Box Rental</h3>
       <p>Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/refrigerated-rental"><img src="/images/sewa-truk-pendingin-reefer.webp" alt="Refrigerated Rental" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>03</i>
       <h3>Refrigerated Rental</h3>
       <p>Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/relocation-service"><img src="/images/jasa-relokasi-peralatan.webp" alt="Relocation Service" width={667} height={1000} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>04</i>
       <h3>Relocation Service</h3>
       <p>Planned moves of offices, equipment and stock between sites, from packing to placement.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/warehouse-service"><img src="/images/layanan-gudang-penyimpanan.webp" alt="Warehouse Service" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>05</i>
       <h3>Warehouse Service</h3>
       <p>Storage, handling and stock movement support, with stock records you can check.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/lubricant-sales-agent"><img src="/images/pelumas-dump-truck-pim.webp" alt="Lubricant Sales Agent" width={667} height={1000} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>06</i>
       <h3>Lubricant Sales Agent</h3>
       <p>Engine, hydraulic and gear lubricants supplied for dump truck fleets, with scheduled reorders.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/cargo"><img src="/images/armada-truk-jalan-tol-pim.webp" alt="Cargo" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>07</i>
       <h3>Cargo</h3>
       <p>Land transportation on our own fleet, with dispatch that keeps you updated from pickup to delivery.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/project-cargo"><img src="/images/layanan-project-cargo-berat.webp" alt="Project Cargo" width={1200} height={748} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>08</i>
       <h3>Project Cargo</h3>
       <p>Heavy and oversized loads for construction, mining and industrial projects, planned step by step.</p>
       <span>View details →</span>
      </div></Link><Link className="scard" href="/en/special-handling-cargo"><img src="/images/pengangkutan-khusus-aman.webp" alt="Special Handling Cargo" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>09</i>
       <h3>Special Handling Cargo</h3>
       <p>Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.</p>
       <span>View details →</span>
      </div></Link>
    </div>
   </div>
  </section>
  <PopularRoutesSection lang="en" />
  <section className="cta-p">
   <div className="wrap">
    <h2>Need a quote for your next move?</h2>
    <Link className="btn ghost big" href="/en#quote">Request a quote</Link>
   </div>
  </section>
    </>
  );
}
