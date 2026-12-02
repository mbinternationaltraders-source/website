import Link from "next/link";
import { buyingGuides } from "@/lib/buying-guides";
import { BuyingGuideLinks } from "@/components/buying-guide-links";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { metadataFor } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = metadataFor(
  "Appliance Parts Buying Guides",
  "Prepare a component enquiry with practical guides to LH1020 cooler pumps, washing machine timers and motor-run capacitor specifications.",
  "/guides",
);

export default function GuidesPage() {
  return <>
    <section className="container page-head">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Buying guides</span></nav>
      <h1 className="title-long">Identify the part. Prepare the order.</h1>
      <p>Buying guides from MB International Traders for manufacturers, workshops and wholesale buyers. Gather the label, dimensions and application details that help us confirm the right component.</p>
    </section>
    <section className="container section-tight" aria-label="Component buying guides">
      <h2 className="sr-only">Component buying guides</h2>
      <BuyingGuideLinks guides={buyingGuides} />
    </section>
    <section className="container section wholesale-copy">
      <h2>Buying more than one component?</h2>
      <p>Our <Link className="text-link" href="/wholesale">wholesale enquiry guide</Link> explains how to prepare a mixed order for delivery in Pakistan or an international enquiry. Include a separate specification and quantity for every item.</p>
      <Link className="text-link" href="/products">Browse the component catalogue →</Link>
    </section>
    <BreadcrumbJsonLd items={[{name:"Home",url:site.url},{name:"Buying guides",url:`${site.url}/guides`}]} />
  </>;
}
