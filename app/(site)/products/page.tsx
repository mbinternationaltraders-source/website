import { getCatalog } from "@/lib/catalog/data";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { metadataFor, jsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { productSearchCopy } from "@/lib/catalog/search-copy";
import { Letters } from "@/components/motion";
import Link from "next/link";
export const metadata = metadataFor(
  "Wholesale Appliance Parts Catalogue",
  "Browse cooler pumps, fan motors, bearings, capacitors, washing machine timers and heating elements. Request a wholesale quotation from Gujranwala, Pakistan.",
  "/products",
);
export default async function Catalog() {
  const catalog = await getCatalog();
  return (
    <>
      <section className="container page-head">
        <Letters as="h1" className="title-long" text="Wholesale appliance parts" />
        <p>
          Motors, pumps, bearings, timers, switches and heating parts. Add what
          you need to your quote list and we’ll confirm price and delivery.
        </p>
      </section>
      <section className="container section-tight">
        <CatalogBrowser {...catalog} />
      </section>
      <section className="container section wholesale-copy">
        <h2>Not sure which specification to request?</h2>
        <p>Use our <Link className="text-link" href="/guides">component buying guides</Link> to gather the label, connection and mounting details. For several parts in one order, read the <Link className="text-link" href="/wholesale">wholesale enquiry requirements</Link>.</p>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Wholesale appliance parts catalogue",
            url: `${site.url}/products`,
            isPartOf: { "@id": `${site.url}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: catalog.products.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: productSearchCopy(p).heading,
                url: `${site.url}/products/${p.slug}`,
              })),
            },
          }),
        }}
      />
    </>
  );
}
