import Link from "next/link";
import { buyingGuidance } from "@/lib/catalog/buying-guidance";
import type { Product } from "@/lib/catalog/types";
import { whatsappLink } from "@/lib/site";
import { guidesForProduct } from "@/lib/buying-guides";
import { BuyingGuideLinks } from "@/components/buying-guide-links";

export function ProductBuyingGuide({ product }: { product: Product }) {
  const items = buyingGuidance[product.slug];
  if (!items) return null;
  return (
    <section className="container section wholesale-copy" aria-labelledby="buying-title">
      <h2 id="buying-title">What to send for a {product.name.toLowerCase()} quotation</h2>
      <p>For manufacturing, workshop or wholesale enquiries, use this checklist to help us identify the correct component.</p>
      <ul className="buying-checklist">{items.map((item) => <li key={item}>{item}</li>)}</ul>
      <p>For orders in Pakistan or international enquiries, include your delivery country, city,
        required quantity and preferred delivery date. Minimum order, availability and shipping terms
        are confirmed individually.</p>
      <p><a className="text-link" href={whatsappLink(`Hello, I would like a wholesale quotation for ${product.name}${product.model ? ` ${product.model}` : ""}. Quantity: __. Delivery country and city: __. Required specifications: __.`)} target="_blank" rel="noopener noreferrer">Discuss this component on WhatsApp →</a></p>
      <Link className="text-link" href="/wholesale">Read the wholesale enquiry guide →</Link>
      <BuyingGuideLinks guides={guidesForProduct(product.slug)} />
    </section>
  );
}
