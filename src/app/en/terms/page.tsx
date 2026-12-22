import Link from 'next/link';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: "/terms",
  title: "Terms & Conditions | PIM Cargo",
  description: "The terms that apply when you request a quote, book a service or place an order with PT Permata Indika Mandiri.",
  lang: 'en',
  image: "/images/og-pim-cargo.jpg",
  type: "website",
});

export default function TermsEnPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{"name":"Home<","path":"/terms"},{"name":"a>","path":"/terms"},{"name":"Terms & Conditions","path":"/terms"}], 'en')} />
      <section className="phero">
   <div className="wrap">
    <p className="crumb"><Link href="/en">Home</Link> / Terms &amp; Conditions</p>
    <p className="eyebrow lt">Legal</p>
    <h1>Terms &amp; Conditions</h1>
    <p className="lead">The terms that apply when you request a quote, book a service or place an order with PT Permata Indika Mandiri.</p>
   </div>
  </section>
  <section className="sec">
   <div className="wrap legal-doc">
    <aside className="toc">
     <p className="eyebrow">Contents</p>
     <a href="#t1">Agreement to these terms</a><a href="#t2">Our services</a><a href="#t3">Quotes and bookings</a><a href="#t4">Payment</a><a href="#t5">Changes and cancellations</a><a href="#t6">Cargo and shipments</a><a href="#t7">Rental trucks</a><a href="#t8">Repair and lubricant orders</a><a href="#t9">Website use and information</a><a href="#t10">Limitation of liability</a><a href="#t11">Changes to these terms</a><a href="#t12">Governing law and contact</a>
     <p className="updated">Last updated: [Date]</p>
    </aside>
    <div>
     <div className="tcard" id="t1">
      <div className="num">Section 01</div>
      <h2>Agreement to these terms</h2>
      <p>These Terms and Conditions govern your use of the PT Permata Indika Mandiri (PIM) website and every quote, booking, shipment, rental, repair or supply order placed with us.</p>
      <p>By requesting a quote, placing an order or using our services, you agree to these terms. If you do not agree, please do not use our services.</p>
     </div>
     <div className="tcard" id="t2">
      <div className="num">Section 02</div>
      <h2>Our services</h2>
      <p>PIM provides cargo, project cargo, special handling cargo (gold, motorcycles and cars), dump truck rental (CDD and CDL), box rental, refrigerated rental, relocation service, warehouse service and lubricant sales agent.</p>
      <p>The details of each service, including what is included, are described on its page. Where a quote or order states something different, the quote or order applies to that job.</p>
     </div>
     <div className="tcard" id="t3">
      <div className="num">Section 03</div>
      <h2>Quotes and bookings</h2>
      <p>Quotes are based on the information you give us: origin, destination, cargo type, weight, dimensions, dates and fleet type. Please make sure this information is accurate and complete.</p>
      <p>Final rates are confirmed after our team has reviewed the cargo or project. A booking is confirmed only when we have agreed the rate, schedule and fleet with you in writing.</p>
     </div>
     <div className="tcard" id="t4">
      <div className="num">Section 04</div>
      <h2>Payment</h2>
      <p>Invoices are issued as stated on your quote or order. Payment is due on the terms printed on the invoice.</p>
      <p>Additional charges such as waiting time, special loading or unloading, restricted access and fuel surcharges will be listed on the quote where they are known in advance. Other charges will be agreed with you before they are applied.</p>
     </div>
     <div className="tcard" id="t5">
      <div className="num">Section 05</div>
      <h2>Changes and cancellations</h2>
      <p>You may ask to change or cancel a booking. Changes are subject to availability and may change the rate. Cancellation charges, if any, will be stated on the quote or order.</p>
      <p>We may change or cancel a schedule because of weather, road conditions, government restrictions or other events outside our control. We will inform you as early as we can and offer a new schedule where possible.</p>
     </div>
     <div className="tcard" id="t6">
      <div className="num">Section 06</div>
      <h2>Cargo and shipments</h2>
      <p>You are responsible for the accuracy of the cargo description, weight, packing and documents, including the commercial invoice, packing list and any permits the cargo requires.</p>
      <p>Prohibited, hazardous or illegal goods may not be shipped. Ask our team before booking anything unusual.</p>
      <p>Please insure your cargo if its value is high. Claims for loss or damage must be raised with us in writing within the period stated in the shipment documents, with supporting evidence.</p>
     </div>
     <div className="tcard" id="t7">
      <div className="num">Section 07</div>
      <h2>Rental trucks</h2>
      <p>A rented truck must be used only for lawful purposes, within its rated capacity and on roads it is permitted to use.</p>
      <p>The renter is responsible for loss of or damage to the truck during the rental period, except for normal wear and faults that were present at handover. Report any damage or fault to us as soon as it happens.</p>
      <p>Drivers must hold the licence class required for the truck. Where we supply a driver, the driver acts under our dispatch instructions.</p>
     </div>
     <div className="tcard" id="t8">
      <div className="num">Section 08</div>
      <h2>Lubricant and other orders</h2>
      <p>Parts and lubricants are supplied as described on the order. Please check deliveries on arrival and tell us about any problem within a reasonable time.</p>
     </div>
     <div className="tcard" id="t9">
      <div className="num">Section 09</div>
      <h2>Website use and information</h2>
      <p>Information on this website is provided for general guidance. Prices, services and availability may change and are confirmed only in a quote or order.</p>
      <p>Contact details, such as CS@permataindika.com, are provided so that you can reach our customer service team. Please do not use the website to send confidential or sensitive personal information.</p>
     </div>
     <div className="tcard" id="t10">
      <div className="num">Section 10</div>
      <h2>Limitation of liability</h2>
      <p>To the extent permitted by law, PIM is not liable for indirect, incidental or consequential losses, including lost profit or business interruption.</p>
      <p>Nothing in these terms limits liability that cannot be limited under the laws of the Republic of Indonesia.</p>
     </div>
     <div className="tcard" id="t11">
      <div className="num">Section 11</div>
      <h2>Changes to these terms</h2>
      <p>We may update these terms from time to time. The version published on this page applies to any quote, booking or order placed after the update.</p>
     </div>
     <div className="tcard" id="t12">
      <div className="num">Section 12</div>
      <h2>Governing law and contact</h2>
      <p>These terms are governed by the laws of the Republic of Indonesia.</p>
      <p>For questions about these terms, contact us at CS@permataindika.com or call <a href="https://wa.me/6281111927989" target="_blank" rel="noopener noreferrer">0811-1192-7989</a>.</p>
     </div>
    </div>
   </div>
  </section>
  <section className="cta-p">
   <div className="wrap">
    <h2>Questions about these terms?</h2>
    <a className="btn ghost big" href="mailto:CS@permataindika.com">Email CS@permataindika.com</a>
   </div>
  </section>
    </>
  );
}
