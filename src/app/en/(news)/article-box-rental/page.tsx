import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-box-rental",
  title: "Box rental: when a closed body is the right choice | PIM Cargo",
  description: "A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load.",
  lang: 'en',
  image: "/images/sewa-truk-box-tertutup.webp",
  type: "article",
});

export default function ArticleBoxRentalEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-box-rental"},{"name":"a>","path":"/article-box-rental"},{"name":"News<","path":"/article-box-rental"},{"name":"a>","path":"/article-box-rental"},{"name":"Box Rental","path":"/article-box-rental"}], 'en')} />
      <JsonLd data={buildArticleSchema({ headline: "Box rental: when a closed body is the right choice", description: "A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load.", path: "/article-box-rental", lang: 'en', image: "/images/sewa-truk-box-tertutup.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/news">News</Link> / Box Rental</p>
     <p className="eyebrow lt">Box Rental</p>
     <h1>Box rental: when a closed body is the right choice</h1>
     <p className="lead">A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load.</p>
    </div>
    <img src="/images/sewa-truk-box-tertutup.webp" alt="Box rental: when a closed body is the right choice" width={1200} height={900} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">When a closed box makes sense</a></li>
      <li><a href="#s2">Choosing the box size</a></li>
      <li><a href="#s3">Before you rent</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/en#quote">Request a quote</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/en/box-rental" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Explore Box Rental →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">When a closed box makes sense</h2>
     <p>A non-refrigerated box truck keeps rain, dust and handling damage away from palletised and packaged goods. It is the everyday choice for dry cargo.</p>
     <h2 id="s2">Choosing the box size</h2>
     <ul>
      <li>Count pallets and stack height first</li>
      <li>Check the door width for loading</li>
      <li>Plan the number of trips for your volume</li>
      <li>Confirm the rental length</li>
     </ul>
     <h2 id="s3">Before you rent</h2>
     <p>Tell us what you are moving and when. We will confirm the truck and the rate in writing before you book.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Refrigerated Rental" data-text="refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental" href="/en/article-refrigerated-rental"><img src="/images/sewa-truk-pendingin-reefer.webp" alt="Refrigerated box truck rental: keeping temperature-sensitive cargo in range" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Refrigerated Rental</i>
       <h3>Refrigerated box truck rental: keeping temperature-sensitive cargo in range</h3>
       <p>For food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Relocation Service" data-text="office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service" href="/en/article-office-relocation"><img src="/images/jasa-relokasi-kantor.webp" alt="Office relocation: how to plan a move without losing a day" width={800} height={1200} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Relocation Service</i>
       <h3>Office relocation: how to plan a move without losing a day</h3>
       <p>A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Warehouse Service" data-text="warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service" href="/en/article-warehouse-storage"><img src="/images/penyimpanan-stok-gudang.webp" alt="Warehouse storage: keeping stock organised and easy to find" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Warehouse Service</i>
       <h3>Warehouse storage: keeping stock organised and easy to find</h3>
       <p>When goods are easy to find, orders leave on time and fewer mistakes reach your customers.</p>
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
