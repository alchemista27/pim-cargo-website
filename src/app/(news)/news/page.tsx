import Link from 'next/link';
import { NewsCatalog, type NewsArticleItem } from '@/components/NewsCatalog';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Shipping insights from the road, the port and the warehouse. | PIM Cargo",
};

const NEWS_ITEMS: NewsArticleItem[] = [
  {
    "featured": false,
    "href": "/article-cdd-vs-cdl",
    "cat": "Dump Truck Rental",
    "searchText": "cdd or cdl dump truck rental: which class fits your project? tight site or long haul? higher volume or shorter cycles? choosing the right dump truck class saves time and money on site. dump truck rental",
    "imgSrc": "/images/pexels-36656998.jpg",
    "imgAlt": "CDD or CDL dump truck rental: which class fits your project?",
    "meta": "Dump Truck Rental",
    "title": "CDD or CDL dump truck rental: which class fits your project?",
    "excerpt": "Tight site or long haul? Higher volume or shorter cycles? Choosing the right dump truck class saves time and money on site."
  },
  {
    "featured": false,
    "href": "/article-box-rental",
    "cat": "Box Rental",
    "searchText": "box rental: when a closed body is the right choice a closed box keeps dry and packaged goods protected on the road. here is how to know if it is the right truck for your load. box rental",
    "imgSrc": "/images/pexels-29399463.jpg",
    "imgAlt": "Box rental: when a closed body is the right choice",
    "meta": "Box Rental",
    "title": "Box rental: when a closed body is the right choice",
    "excerpt": "A closed box keeps dry and packaged goods protected on the road. Here is how to know if it is the right truck for your load."
  },
  {
    "featured": false,
    "href": "/article-refrigerated-rental",
    "cat": "Refrigerated Rental",
    "searchText": "refrigerated box truck rental: keeping temperature-sensitive cargo in range for food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range. refrigerated rental",
    "imgSrc": "/images/pexels-27099094.jpg",
    "imgAlt": "Refrigerated box truck rental: keeping temperature-sensitive cargo in range",
    "meta": "Refrigerated Rental",
    "title": "Refrigerated box truck rental: keeping temperature-sensitive cargo in range",
    "excerpt": "For food, medicine and other sensitive goods, the temperature log is the evidence that the cargo stayed in range."
  },
  {
    "featured": false,
    "href": "/article-office-relocation",
    "cat": "Relocation Service",
    "searchText": "office relocation: how to plan a move without losing a day a good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department. relocation service",
    "imgSrc": "/images/pexels-7218678.jpg",
    "imgAlt": "Office relocation: how to plan a move without losing a day",
    "meta": "Relocation Service",
    "title": "Office relocation: how to plan a move without losing a day",
    "excerpt": "A good relocation starts weeks before the truck arrives: a survey, clear labels and a plan for every department."
  },
  {
    "featured": false,
    "href": "/article-warehouse-storage",
    "cat": "Warehouse Service",
    "searchText": "warehouse storage: keeping stock organised and easy to find when goods are easy to find, orders leave on time and fewer mistakes reach your customers. warehouse service",
    "imgSrc": "/images/pexels-4487363.jpg",
    "imgAlt": "Warehouse storage: keeping stock organised and easy to find",
    "meta": "Warehouse Service",
    "title": "Warehouse storage: keeping stock organised and easy to find",
    "excerpt": "When goods are easy to find, orders leave on time and fewer mistakes reach your customers."
  },
  {
    "featured": false,
    "href": "/article-lubricant",
    "cat": "Lubricant Sales Agent",
    "searchText": "choosing the right lubricant for your dump truck fleet each part of a dump truck runs on a different fluid. the right engine, hydraulic, gear and grease products protect the parts that work hardest. lubricant sales agent",
    "imgSrc": "/images/pexels-38150961.jpg",
    "imgAlt": "Choosing the right lubricant for your dump truck fleet",
    "meta": "Lubricant Sales Agent",
    "title": "Choosing the right lubricant for your dump truck fleet",
    "excerpt": "Each part of a dump truck runs on a different fluid. The right engine, hydraulic, gear and grease products protect the parts that work hardest."
  },
  {
    "featured": false,
    "href": "/article-fcl-vs-lcl",
    "cat": "Cargo",
    "searchText": "fcl vs lcl shipping: which cargo option fits your shipment? full container or shared container? how much you ship, how fast it must arrive and how much control you want decide the answer. cargo",
    "imgSrc": "/images/pexels-27099093.jpg",
    "imgAlt": "FCL vs LCL shipping: which cargo option fits your shipment?",
    "meta": "Cargo",
    "title": "FCL vs LCL shipping: which cargo option fits your shipment?",
    "excerpt": "Full container or shared container? How much you ship, how fast it must arrive and how much control you want decide the answer."
  },
  {
    "featured": false,
    "href": "/article-cargo-tracking",
    "cat": "Cargo",
    "searchText": "real-time cargo tracking: how to keep deliveries on time a late shipment is rarely the real problem. not knowing about it is. here is what good tracking updates should include. cargo",
    "imgSrc": "/images/pexels-35501717.jpg",
    "imgAlt": "Real-time cargo tracking: how to keep deliveries on time",
    "meta": "Cargo",
    "title": "Real-time cargo tracking: how to keep deliveries on time",
    "excerpt": "A late shipment is rarely the real problem. Not knowing about it is. Here is what good tracking updates should include."
  },
  {
    "featured": false,
    "href": "/article-project-cargo",
    "cat": "Project Cargo",
    "searchText": "project cargo: planning the move of heavy equipment heavy equipment does not fit a standard truck. route survey, trailer choice and a single coordinator make the difference. project cargo",
    "imgSrc": "/images/pexels-5961982.jpg",
    "imgAlt": "Project cargo: planning the move of heavy equipment",
    "meta": "Project Cargo",
    "title": "Project cargo: planning the move of heavy equipment",
    "excerpt": "Heavy equipment does not fit a standard truck. Route survey, trailer choice and a single coordinator make the difference."
  },
  {
    "featured": false,
    "href": "/article-special-handling",
    "cat": "Special Handling Cargo",
    "searchText": "special handling: moving gold, motorcycles and cars safely gold, motorcycles and cars each need different care. here is how we secure them from pickup to handover. special handling cargo",
    "imgSrc": "/images/pexels-34539243.jpg",
    "imgAlt": "Special handling: moving gold, motorcycles and cars safely",
    "meta": "Special Handling Cargo",
    "title": "Special handling: moving gold, motorcycles and cars safely",
    "excerpt": "Gold, motorcycles and cars each need different care. Here is how we secure them from pickup to handover."
  }
];

export default function NewsPage() {
  return (
    <>
      <section className="phero">
   <div className="wrap phero-in">
    <div>
     <p className="crumb"><Link href="/">Home</Link> / News</p>
     <p className="eyebrow lt">News &amp; insights</p>
     <h1>Shipping insights from the road, the port and the warehouse.</h1>
     <p className="lead">Practical guides on cargo, rentals, relocation, warehousing, special handling and lubricants, written by the people who run our trucks every day.</p>
    </div>
    <img src="/images/pexels-40650628.jpg" alt="Shipping insights from the road, the port and the warehouse." />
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
    <Link className="btn ghost big" href="/#quote">Request a quote</Link>
   </div>
  </section>
  
    </>
  );
}
