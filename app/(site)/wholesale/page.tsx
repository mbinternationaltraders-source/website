import Link from "next/link";
import { metadataFor, jsonLd } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { getCatalog } from "@/lib/catalog/data";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { Letters } from "@/components/motion";
import { buyingGuides } from "@/lib/buying-guides";
import { BuyingGuideLinks } from "@/components/buying-guide-links";

export const metadata = metadataFor(
  "Wholesale Appliance Components from Pakistan",
  "Request appliance component quotations from MB International Traders in Gujranwala. Buying requirements for manufacturers and Pakistan or overseas wholesalers.",
  "/wholesale",
);

const faqs = [
  ["Can buyers outside Pakistan enquire?", "Yes. International wholesale enquiries are welcome. Send the delivery country, city, part specifications and quantity. We confirm whether we can fulfil the requirement and agree shipping arrangements before accepting an order."],
  ["Is there one minimum order for all components?", "No single minimum order is published for the entire catalogue. Minimum quantities depend on the component and variant and are confirmed in the quotation."],
  ["Can I request different components together?", "Yes. Add products to one quote list or send a consolidated requirement by WhatsApp or email. Include a separate quantity and specification for each item."],
  ["Are prices and delivery charges fixed?", "Pricing, availability, delivery charges and lead time are quoted against the actual requirement. A catalogue listing is not a promise of stock or a fixed delivery date."],
  ["What should an overseas buyer confirm before ordering?", "Confirm the product specification, packing, destination, shipping arrangements, payment terms and any required documents with our team. Country-specific eligibility and certification requirements must be checked for the actual order."],
];

export default async function Wholesale() {
  const { products } = await getCatalog();
  const enquiry = whatsappLink("Hello MB International Traders, I need a wholesale quotation. Company: __. Products and specifications: __. Quantity: __. Delivery country and city: __. Required date: __.");
  return <>
    <section className="container page-head">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Wholesale enquiries</span></nav>
      <Letters as="h1" className="title-long" text="Wholesale appliance components" stagger={18} />
      <p>MB International Traders supplies appliance components from Gujranwala, Pakistan.
        Manufacturers, assemblers, spare-parts wholesalers and workshop buyers can request
        a quotation for one component or a mixed requirement. International enquiries are welcome.</p>
      <a className="pill pill-dark" href={enquiry} target="_blank" rel="noopener noreferrer">Send a wholesale enquiry</a>
    </section>
    <section className="container section-tight wholesale-copy">
      <h2>Components in the catalogue</h2>
      <p>Explore the listed products to review photographs and available specifications.
        Where a rating or dimension is not confirmed, send the existing part label or a drawing.
        We confirm the exact variant before supply.</p>
      <ul className="chips">{products.map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}{p.model ? ` ${p.model}` : ""}</Link></li>)}</ul>
    </section>
    <section className="container section wholesale-copy">
      <h2>A complete quotation starts with these details</h2>
      <ol className="buying-checklist">
        <li><strong>Component:</strong> product name, model, part number and intended appliance or assembly.</li>
        <li><strong>Specification:</strong> ratings, dimensions, connections and photographs of the nameplate or existing part.</li>
        <li><strong>Quantity:</strong> number of pieces per item, required variants and whether this is a one-time or recurring requirement.</li>
        <li><strong>Destination:</strong> delivery country and city, plus the date you need the goods.</li>
        <li><strong>Business details:</strong> company name, contact person and a phone number or email for the quotation.</li>
        <li><strong>Order requirements:</strong> any packaging, documentation or shipping requirements that need to be discussed.</li>
      </ol>
      <p>Send these details on <a className="text-link" href={enquiry} target="_blank" rel="noopener noreferrer">WhatsApp</a> or
        email <a className="text-link" href={`mailto:${site.email}?subject=Wholesale%20component%20enquiry`}>{site.email}</a>.
        You can also <Link className="text-link" href="/products">build a product quote list</Link>.</p>
    </section>
    <section className="container section-tight wholesale-copy">
      <h2>For Pakistan and international wholesale buyers</h2>
      <p>Our business is based in Gujranwala. Include your destination even when ordering within Pakistan,
        because delivery arrangements depend on the shipment. Overseas buyers should provide the
        destination country and any required product or shipping documentation at the enquiry stage.</p>
      <p>We confirm availability, minimum order, pricing and delivery terms for each request.
        Submitting an enquiry does not place an order or take payment. Please wait for a confirmed
        quotation before making purchasing or delivery commitments.</p>
      <Link className="text-link" href="/contact">Contact details and location →</Link>
    </section>
    <section className="container section wholesale-copy">
      <h2>Help identifying your components</h2>
      <p>Prepare the details for each item before sending a mixed requirement. These guides explain which labels, dimensions and application details to include.</p>
      <BuyingGuideLinks guides={buyingGuides} />
    </section>
    <section className="container section wholesale-copy" aria-labelledby="wholesale-faq">
      <h2 id="wholesale-faq">Wholesale buying questions</h2>
      <div className="faq-list">{faqs.map(([q,a],i) => <details className="faq-item" key={q} open={i===0}><summary>{q}<span className="faq-icon" aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
    </section>
    <BreadcrumbJsonLd items={[{name:"Home",url:site.url},{name:"Wholesale enquiries",url:`${site.url}/wholesale`}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({
      "@context":"https://schema.org","@type":"FAQPage",
      mainEntity:faqs.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}})),
    })}} />
  </>;
}
