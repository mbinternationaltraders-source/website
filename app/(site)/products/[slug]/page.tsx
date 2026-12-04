import { Suspense } from "react";
import { PageLoader } from "@/components/page-loader";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog, getProduct } from "@/lib/catalog/data";
import { ProductDetail } from "@/components/catalog/product-detail";
import { ProductCard } from "@/components/catalog/product-card";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { ProductBuyingGuide } from "@/components/product-buying-guide";
import { getPhotos, photoSrc } from "@/lib/catalog/media";
import { metadataFor, jsonLd } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { productSearchCopy } from "@/lib/catalog/search-copy";
export async function generateStaticParams() {
  return (await getCatalog()).products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = await getProduct((await params).slug);
  // Resolved before the page streams, so an unknown slug gets a real 404 status, not a "soft 404".
  if (!p) notFound();
  const copy = productSearchCopy(p);
  return metadataFor(copy.title, copy.description, `/products/${p.slug}`);
}
async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const copy = productSearchCopy(product);
  const { products, industries } = await getCatalog();
  const related = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        p.industries.some((i) => product.industries.includes(i)),
    )
    .slice(0, 4);
  return (
    <>
      <section className="container product-page">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/products">Products</Link>
          <span>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
        <ProductDetail product={product} industries={industries} />
      </section>
      <ProductBuyingGuide product={product} />
      {/* Buyers in Pakistan search "<part> price in Pakistan". Answer that intent honestly: how the
          wholesale rate is set and how to get it, never an unconfirmed figure. */}
      <section className="container section wholesale-copy" aria-labelledby="price-title">
        <h2 id="price-title">{copy.heading}: wholesale price in Pakistan</h2>
        <p>
          We do not list a fixed price because the wholesale rate depends on the quantity, the exact
          specification or variant and where the order is delivered. Send those three details and we
          reply with the unit price, minimum order and delivery terms. Nothing is ordered until you agree.
        </p>
        <p>
          <a className="text-link" href={whatsappLink(`Hello, please quote ${copy.heading}. Quantity: , delivery city: `)} target="_blank" rel="noopener noreferrer">Ask for a price on WhatsApp</a>
          {" "}or call {site.phoneDisplay}. We are based in {site.address.city}, Pakistan, and also quote for overseas buyers. See{" "}
          <Link className="text-link" href="/wholesale">how wholesale enquiries work</Link>.
        </p>
      </section>
      {related.length > 0 && (
        <section className="container section">
          <div className="section-head">
            <h2>Often quoted together</h2>
            <Link className="text-link" href="/products">
              View all products
            </Link>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
      <BreadcrumbJsonLd items={[
        { name: "Home", url: site.url },
        { name: "Products", url: `${site.url}/products` },
        { name: product.name, url: `${site.url}/products/${product.slug}` },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Product",
            "@id": `${site.url}/products/${product.slug}#product`,
            name: copy.heading,
            description: product.summary,
            category: product.family,
            manufacturer: { "@id": `${site.url}/#organization` },
            url: `${site.url}/products/${product.slug}`,
            image: [
              ...getPhotos(product.slug).map((photo) => new URL(photoSrc(photo, 1100), site.url).toString()),
              ...(product.media ?? []).map((photo) => new URL(photo.url, site.url).toString()),
            ],
            brand: { "@type": "Brand", name: "C3M" },
            ...(product.model ? { model: product.model } : {}),
            additionalProperty: product.specs
              .filter((s) => s.value)
              .map((s) => ({
                "@type": "PropertyValue",
                name: s.label,
                value: s.value,
              })),
          }),
        }}
      />
    </>
  );
}

export default function Page(props: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={<PageLoader />}
    >
      <ProductPage {...props} />
    </Suspense>
  );
}
