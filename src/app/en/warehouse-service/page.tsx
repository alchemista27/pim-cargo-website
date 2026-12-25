import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildFaqSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { buildServiceSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  path: "/warehouse-service",
  title: "Warehouse service for storage and stock movement. | PIM Cargo",
  description: "Storage, handling and stock movement support, so your goods are kept in order and ready to ship.",
  lang: 'en',
  image: "/images/layanan-gudang-penyimpanan.webp",
  type: "website",
});

export default function WarehouseServiceEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/warehouse-service"},{"name":"a>","path":"/warehouse-service"},{"name":"Services<","path":"/warehouse-service"},{"name":"a>","path":"/warehouse-service"},{"name":"Warehouse Service","path":"/warehouse-service"}], 'en')} />
      <JsonLd data={buildFaqSchema([{"question":"How long can I store goods?","answer":"Storage periods are flexible and agreed with you."},{"question":"Do you track stock?","answer":"Yes. You can check the stock records for your goods."},{"question":"Can you link storage with trucking?","answer":"Yes. Our trucks can collect from and deliver to the warehouse."}])} />
      <JsonLd data={buildServiceSchema({ name: "Warehouse service for storage and stock movement.", description: "Storage, handling and stock movement support, so your goods are kept in order and ready to ship.", path: "/warehouse-service", lang: 'en', image: "/images/layanan-gudang-penyimpanan.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/services">Services</Link> / Warehouse Service</p>
     <p className="eyebrow lt">Service 05 · Warehouse Service</p>
     <h1>Warehouse service for storage and stock movement.</h1>
     <p className="lead">Storage, handling and stock movement support, so your goods are kept in order and ready to ship.</p>
     <div className="row" style={{ marginTop: "32px" }}>
      <Link className="btn cta-b big" href="/en#quote">Request a quote</Link><Link className="btn ghost big" href="/en/services">All services</Link>
     </div>
    </div>
    <img src="/images/layanan-gudang-penyimpanan.webp" alt="Warehouse service for storage and stock movement." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap two">
    <div>
     <p className="eyebrow">Overview</p>
     <h2>Organised space, handled with care.</h2>
     <p className="lead">We store and handle goods in an organised warehouse, keep stock records you can check, and move goods in and out on the schedule your business needs.</p>
    </div>
    <div className="spec">
     <h3>What is included</h3>
     <ul>
      <li>Storage for palletised and packaged goods</li>
      <li>Receiving, put-away and dispatch</li>
      <li>Stock records you can check</li>
      <li>Pick and pack for outgoing orders</li>
      <li>Connection to our land transportation service</li>
      <li>Flexible storage periods</li>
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
      <h4>Organised racking</h4>
      <p>Goods stored by pallet and location.</p>
     </div>
     <div>
      <h4>Stock visibility</h4>
      <p>Stock records you can check.</p>
     </div>
     <div>
      <h4>Dispatch ready</h4>
      <p>Orders picked and loaded on time.</p>
     </div>
     <div>
      <h4>Connected to transport</h4>
      <p>Our trucks collect and deliver from the warehouse.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <img src="/images/operasional-gudang-palet.webp" alt="Warehouse Service" className="banner" width={667} height={1000} loading="lazy" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">How it works</p>
    <h2>From first call to a working service in four steps.</h2>
    <div className="steps">
     <div>
      <b>1</b>
      <h4>Share your stock</h4>
      <p>Type, volume and handling needs.</p>
     </div>
     <div>
      <b>2</b>
      <h4>Plan the space</h4>
      <p>We agree the storage area and period.</p>
     </div>
     <div>
      <b>3</b>
      <h4>Receive goods</h4>
      <p>Goods checked in and recorded.</p>
     </div>
     <div>
      <b>4</b>
      <h4>Store and dispatch</h4>
      <p>Goods kept and shipped on schedule.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap two">
    <div>
     <p className="eyebrow">FAQ</p>
     <h2>Common questions about warehouse service.</h2>
     <a className="btn" href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">Call 0811-1192-7989</a>
    </div>
    <div className="faq-w">
     <details open>
      <summary>How long can I store goods?</summary>
      <p>Storage periods are flexible and agreed with you.</p>
     </details>
     <details>
      <summary>Do you track stock?</summary>
      <p>Yes. You can check the stock records for your goods.</p>
     </details>
     <details>
      <summary>Can you link storage with trucking?</summary>
      <p>Yes. Our trucks can collect from and deliver to the warehouse.</p>
     </details>
    </div>
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <p className="eyebrow">Other services</p>
    <h2>Explore more of what we do.</h2>
    <div className="grid3">
     <Link className="svc" href="/en/lubricant-sales-agent"><i>06</i> 
      <h3>Lubricant Sales Agent</h3> 
      <p>Engine, hydraulic and gear lubricants supplied for dump truck fleets, with scheduled reorders.</p> 
      <em>→</em></Link><Link className="svc" href="/en/cargo"><i>07</i> 
      <h3>Cargo</h3> 
      <p>Land transportation on our own fleet, with dispatch that keeps you updated from pickup to delivery.</p>
      <em>→</em></Link><Link className="svc" href="/en/project-cargo"><i>08</i> 
      <h3>Project Cargo</h3> 
      <p>Heavy and oversized loads for construction, mining and industrial projects, planned step by step.</p> 
      <em>→</em></Link>
    </div>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <h2>Need a quote for your next move?</h2>
    <Link className="btn ghost big" href="/en#quote">Request a quote</Link>
   </div>
  </section>
    </>
  );
}
