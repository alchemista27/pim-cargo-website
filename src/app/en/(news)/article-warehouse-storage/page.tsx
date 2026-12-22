import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-warehouse-storage",
  title: "Warehouse storage: keeping stock organised and easy to find | PIM Cargo",
  description: "When goods are easy to find, orders leave on time and fewer mistakes reach your customers.",
  lang: 'en',
  image: "/images/penyimpanan-stok-gudang.webp",
  type: "article",
});

export default function ArticleWarehouseStorageEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-warehouse-storage"},{"name":"a>","path":"/article-warehouse-storage"},{"name":"News<","path":"/article-warehouse-storage"},{"name":"a>","path":"/article-warehouse-storage"},{"name":"Warehouse Service","path":"/article-warehouse-storage"}], 'en')} />
      <JsonLd data={buildArticleSchema({ headline: "Warehouse storage: keeping stock organised and easy to find", description: "When goods are easy to find, orders leave on time and fewer mistakes reach your customers.", path: "/article-warehouse-storage", lang: 'en', image: "/images/penyimpanan-stok-gudang.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/news">News</Link> / Warehouse Service</p>
     <p className="eyebrow lt">Warehouse Service</p>
     <h1>Warehouse storage: keeping stock organised and easy to find</h1>
     <p className="lead">When goods are easy to find, orders leave on time and fewer mistakes reach your customers.</p>
    </div>
    <img src="/images/penyimpanan-stok-gudang.webp" alt="Warehouse storage: keeping stock organised and easy to find" width={1200} height={800} fetchPriority="high" decoding="async" />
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
      <Link className="btn cta-b" href="/en#quote">Request a quote</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/en/warehouse-service" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Explore Warehouse Service →</Link></p></div>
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
     <Link className="scard item" data-cat="Lubricant Sales Agent" data-text="choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent" href="/en/article-lubricant"><img src="/images/agen-pelumas-armada-truk.webp" alt="Choosing the right lubricant for your dump truck fleet" width={1200} height={801} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Lubricant Sales Agent</i>
       <h3>Choosing the right lubricant for your dump truck fleet</h3>
       <p>Each part of a dump truck runs on a different fluid. The right engine, hydraulic, gear and grease products protect the parts that work hardest.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Project Cargo" data-text="project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo" href="/en/article-project-cargo"><img src="/images/project-cargo-alat-berat.webp" alt="Project cargo: planning the move of heavy equipment" width={1200} height={898} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Project Cargo</i>
       <h3>Project cargo: planning the move of heavy equipment</h3>
       <p>Heavy equipment does not fit a standard truck. Route survey, trailer choice and a single coordinator make the difference.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Special Handling Cargo" data-text="special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo" href="/en/article-special-handling"><img src="/images/special-handling-kendaraan-emas.webp" alt="Special handling: moving gold, motorcycles and cars safely" width={1200} height={900} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Special Handling Cargo</i>
       <h3>Special handling: moving gold, motorcycles and cars safely</h3>
       <p>Gold, motorcycles and cars each need different care. Here is how we secure them from pickup to handover.</p>
       <span>Read article →</span>
      </div></Link>
    </div>
    <Link className="btn" href="/en/news" style={{ marginTop: "36px" }}>Back to all articles</Link>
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
