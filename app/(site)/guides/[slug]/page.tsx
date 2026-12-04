import Link from "next/link";
import { notFound } from "next/navigation";
import { buyingGuides, getBuyingGuide } from "@/lib/buying-guides";
import { getCatalog } from "@/lib/catalog/data";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { metadataFor, jsonLd } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return buyingGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const guide = getBuyingGuide((await params).slug);
  if (!guide) notFound();
  return metadataFor(guide.seoTitle ?? guide.title, guide.description, `/guides/${guide.slug}`);
}

export default async function BuyingGuidePage({ params }: Props) {
  const guide = getBuyingGuide((await params).slug);
  if (!guide) notFound();
  const { products } = await getCatalog();
  const relevantProducts = products.filter((product) => guide.productSlugs.includes(product.slug));
  const url = `${site.url}/guides/${guide.slug}`;
  return <>
    <article className="container guide-article">
      <header className="page-head">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/guides">Buying guides</Link><span>/</span><span aria-current="page">Component guide</span></nav>
        <h1 className="title-long">{guide.title}</h1>
        <p>{guide.intro}</p>
        <p className="guide-byline">By <Link href="/about">{site.name}</Link> · Updated <time dateTime={guide.updatedAt}>{new Date(`${guide.updatedAt}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>
      </header>
      <div className="guide-body">
        <nav className="guide-contents" aria-label="On this page">
          <h2>In this guide</h2>
          <ol>{guide.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index + 1}`}>{section.heading}</a></li>)}</ol>
        </nav>
        {guide.sections.map((section, index) => <section className="guide-section" id={`section-${index + 1}`} key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.checklist && <ul className="buying-checklist">{section.checklist.map((item) => <li key={item}>{item}</li>)}</ul>}
        </section>)}
        <section className="guide-section" aria-labelledby="catalogue-reference">
          <h2 id="catalogue-reference">Catalogue references</h2>
          <p>Review the product photographs and listed specifications alongside this guide. Unconfirmed details need to be checked with the team for your order.</p>
          <ul className="buying-checklist">{relevantProducts.map((product) => <li key={product.slug}><Link className="text-link" href={`/products/${product.slug}`}>{product.name}{product.model ? ` ${product.model}` : ""}</Link> — {product.summary}</li>)}</ul>
        </section>
        <section className="guide-section guide-enquiry" aria-labelledby="enquiry-template">
          <h2 id="enquiry-template">Use this enquiry template</h2>
          <p>Replace the blanks with your requirement. The same details can be sent by WhatsApp or email.</p>
          <blockquote>{guide.enquiry}</blockquote>
          <a className="pill pill-dark" href={whatsappLink(guide.enquiry)} target="_blank" rel="noopener noreferrer">Open this enquiry in WhatsApp</a>
          <p>For mixed orders, see our <Link className="text-link" href="/wholesale">wholesale buying requirements</Link>. For our location and other ways to reach us, visit <Link className="text-link" href="/contact">contact details</Link>.</p>
        </section>
      </div>
    </article>
    <BreadcrumbJsonLd items={[{name:"Home",url:site.url},{name:"Buying guides",url:`${site.url}/guides`},{name:guide.title,url}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({
      "@context":"https://schema.org", "@type":"Article", "@id":`${url}#article`,
      headline:guide.title, description:guide.description, url, mainEntityOfPage:url,
      datePublished:"2026-12-02", dateModified:guide.updatedAt, inLanguage:"en",
      author:{"@type":"Organization","@id":`${site.url}/#organization`,name:site.name,url:`${site.url}/about`},
      publisher:{"@type":"Organization","@id":`${site.url}/#organization`,name:site.name,url:site.url},
      about:relevantProducts.map((product)=>({"@type":"Product","@id":`${site.url}/products/${product.slug}#product`,name:product.name,url:`${site.url}/products/${product.slug}`})),
    })}} />
  </>;
}
