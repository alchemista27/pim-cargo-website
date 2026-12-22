import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { NewsCatalog, type NewsArticleItem } from '@/components/NewsCatalog';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/news",
  title: "Shipping insights from the road, the port and the warehouse. | PIM Cargo",
  description: "Practical guides on cargo, rentals, relocation, warehousing, special handling and lubricants, written by the people who run our trucks every day.",
  lang: 'en',
  image: "/images/armada-truk-jalan-tol-pim.webp",
  type: "website",
});

const NEWS_ITEMS: NewsArticleItem[] = [
  {
    "featured": false,
    "href": "/article-cdd-vs-cdl",
    "cat": "Dump Truck Rental",
    "searchText": "cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site.",
    "imgSrc": "/images/sewa-dump-truck-cdd-cdl.webp",
    "imgAlt": "CDD or CDL dump truck rental: which class fits your project?",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Dump Truck Rental",
    "title": "CDD or CDL dump truck rental: which class fits your project?",
    "excerpt": "Tight site or long haul? Higher volume or shorter cycles? Choosing the right dump truck class saves time and money on site."
  },
  {
    "featured": false,
    "href": "/article-box-rental",
    "cat": "Box Rental",
    "searchText": "box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load.",
    "imgSrc": "/images/sewa-truk-box-tertutup.webp",
    "imgAlt": "Box rental: when a closed body is the right choice",
    "imgWidth": 1200,
    "imgHeight": 900,
    "meta": "Box Rental",
    "title": "Box rental: when a closed body is the right choice",
    "excerpt": "A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load."
  },
  {
    "featured": false,
    "href": "/article-refrigerated-rental",
    "cat": "Refrigerated Rental",
    "searchText": "refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range.",
    "imgSrc": "/images/sewa-truk-pendingin-reefer.webp",
    "imgAlt": "Refrigerated box truck rental: keeping temperature-sensitive cargo in range",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Refrigerated Rental",
    "title": "Refrigerated box truck rental: keeping temperature-sensitive cargo in range",
    "excerpt": "For food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range."
  },
  {
    "featured": false,
    "href": "/article-office-relocation",
    "cat": "Relocation Service",
    "searchText": "office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department.",
    "imgSrc": "/images/jasa-relokasi-kantor.webp",
    "imgAlt": "Office relocation: how to plan a move without losing a day",
    "imgWidth": 800,
    "imgHeight": 1200,
    "meta": "Relocation Service",
    "title": "Office relocation: how to plan a move without losing a day",
    "excerpt": "A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department."
  },
  {
    "featured": false,
    "href": "/article-warehouse-storage",
    "cat": "Warehouse Service",
    "searchText": "warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers.",
    "imgSrc": "/images/penyimpanan-stok-gudang.webp",
    "imgAlt": "Warehouse storage: keeping stock organised and easy to find",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Warehouse Service",
    "title": "Warehouse storage: keeping stock organised and easy to find",
    "excerpt": "When goods are easy to find, orders leave on time and fewer mistakes reach your customers."
  },
  {
    "featured": false,
    "href": "/article-lubricant",
    "cat": "Lubricant Sales Agent",
    "searchText": "choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest.",
    "imgSrc": "/images/agen-pelumas-armada-truk.webp",
    "imgAlt": "Choosing the right lubricant for your dump truck fleet",
    "imgWidth": 1200,
    "imgHeight": 801,
    "meta": "Lubricant Sales Agent",
    "title": "Choosing the right lubricant for your dump truck fleet",
    "excerpt": "Each part of a dump truck runs on a different fluid. The right engine, hydraulic, gear and grease products protect the parts that work hardest."
  },
  {
    "featured": false,
    "href": "/article-fcl-vs-lcl",
    "cat": "Cargo",
    "searchText": "fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer.",
    "imgSrc": "/images/pengiriman-kargo-fcl-lcl.webp",
    "imgAlt": "FCL vs LCL shipping: which cargo option fits your shipment?",
    "imgWidth": 1200,
    "imgHeight": 800,
    "meta": "Cargo",
    "title": "FCL vs LCL shipping: which cargo option fits your shipment?",
    "excerpt": "Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer."
  },
  {
    "featured": false,
    "href": "/article-cargo-tracking",
    "cat": "Cargo",
    "searchText": "real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include.",
    "imgSrc": "/images/pelacakan-kargo-real-time.webp",
    "imgAlt": "Real-time cargo tracking: how to keep deliveries on time",
    "imgWidth": 1200,
    "imgHeight": 900,
    "meta": "Cargo",
    "title": "Real-time cargo tracking: how to keep deliveries on time",
    "excerpt": "A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include."
  },
  {
    "featured": false,
    "href": "/article-project-cargo",
    "cat": "Project Cargo",
    "searchText": "project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference.",
    "imgSrc": "/images/project-cargo-alat-berat.webp",
    "imgAlt": "Project cargo: planning the move of heavy equipment",
    "imgWidth": 1200,
    "imgHeight": 898,
    "meta": "Project Cargo",
    "title": "Project cargo: planning the move of heavy equipment",
    "excerpt": "Heavy equipment does not fit a standard truck. Route survey, trailer choice and a single coordinator make the difference."
  },
  {
    "featured": false,
    "href": "/article-special-handling",
    "cat": "Special Handling Cargo",
    "searchText": "special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover.",
    "imgSrc": "/images/special-handling-kendaraan-emas.webp",
    "imgAlt": "Special handling: moving gold, motorcycles and cars safely",
    "imgWidth": 1200,
    "imgHeight": 900,
    "meta": "Special Handling Cargo",
    "title": "Special handling: moving gold, motorcycles and cars safely",
    "excerpt": "Gold, motorcycles and cars each need different care. Here is how we secure them from pickup to handover."
  }
];

export default function NewsEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/news"},{"name":"a>","path":"/news"},{"name":"News","path":"/news"}], 'en')} />
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/en">Home</Link> / News</p>
     <p className="eyebrow lt">News &amp; insights</p>
     <h1>Shipping insights from the road, the port and the warehouse.</h1>
     <p className="lead">Practical guides on cargo, rentals, relocation, warehousing, special handling and lubricants, written by the people who run our trucks every day.</p>
    </div>
    <img src="/images/armada-truk-jalan-tol-pim.webp" alt="Shipping insights from the road, the port and the warehouse." width={1200} height={800} fetchPriority="high" decoding="async" />
   </div>
  </section>
  <section className="sec">
   <div className="wrap">
    <NewsCatalog items={NEWS_ITEMS} />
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
