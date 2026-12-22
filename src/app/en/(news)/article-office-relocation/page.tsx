import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildArticleSchema } from '@/lib/schema';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/article-office-relocation",
  title: "Office relocation: how to plan a move without losing a day | PIM Cargo",
  description: "A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department.",
  lang: 'en',
  image: "/images/jasa-relokasi-kantor.webp",
  type: "article",
});

export default function ArticleOfficeRelocationEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/article-office-relocation"},{"name":"a>","path":"/article-office-relocation"},{"name":"News<","path":"/article-office-relocation"},{"name":"a>","path":"/article-office-relocation"},{"name":"Relocation Service","path":"/article-office-relocation"}], 'en')} />
      <JsonLd data={buildArticleSchema({ headline: "Office relocation: how to plan a move without losing a day", description: "A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department.", path: "/article-office-relocation", lang: 'en', image: "/images/jasa-relokasi-kantor.webp" })} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / <Link href="/en/news">News</Link> / Relocation Service</p>
     <p className="eyebrow lt">Relocation Service</p>
     <h1>Office relocation: how to plan a move without losing a day</h1>
     <p className="lead">A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department.</p>
    </div>
    <img src="/images/jasa-relokasi-kantor.webp" alt="Office relocation: how to plan a move without losing a day" width={800} height={1200} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap art">
    <aside className="toc">
     <p className="eyebrow">In this article</p>
     <ol>
      <li><a href="#s1">Start with a survey</a></li>
      <li><a href="#s2">Label every item</a></li>
      <li><a href="#s3">Plan the day</a></li>
     </ol>
     <div className="cta-card">
      <h4>Need a truck or a quote?</h4>
      <p>Tell us what you are moving and we will reply with options.</p>
      <Link className="btn cta-b" href="/en#quote">Request a quote</Link>
     <p style={{ marginTop: "12px", marginBottom: "0" }}><Link href="/en/relocation-service" style={{ color: "#fff", textDecoration: "underline", fontSize: "15px" }}>Explore Relocation Service →</Link></p></div>
    </aside>
    <article className="prose">
     <h2 id="s1">Start with a survey</h2>
     <p>Walk both sites before the move. Note access routes, lifts and stairs, parking for the truck, and where each department will sit.</p>
     <h2 id="s2">Label every item</h2>
     <ul>
      <li>Number each box and piece of furniture</li>
      <li>Match labels to the room at the new site</li>
      <li>Keep a list of what is in each box</li>
      <li>Keep critical files and equipment with you</li>
     </ul>
     <h2 id="s3">Plan the day</h2>
     <p>Agree the move date, the team and the truck size in advance. Checking items in at the new site stops anything going missing.</p>
    </article>
   </div>
  </section>
  <section className="sec alt">
   <div className="wrap">
    <p className="eyebrow">Keep reading</p>
    <h2>More from our news.</h2>
    <div className="bgrid">
     <Link className="scard item" data-cat="Warehouse Service" data-text="warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service" href="/en/article-warehouse-storage"><img src="/images/penyimpanan-stok-gudang.webp" alt="Warehouse storage: keeping stock organised and easy to find" width={1200} height={800} loading="lazy" decoding="async" /> 
      <div className="b">
       <i>Warehouse Service</i>
       <h3>Warehouse storage: keeping stock organised and easy to find</h3>
       <p>When goods are easy to find, orders leave on time and fewer mistakes reach your customers.</p>
       <span>Read article →</span>
      </div></Link><Link className="scard item" data-cat="Lubricant Sales Agent" data-text="choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent" href="/en/article-lubricant"><img src="/images/agen-pelumas-armada-truk.webp" alt="Choosing the right lubricant for your dump truck fleet" width={1200} height={801} loading="lazy" decoding="async" /> 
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
