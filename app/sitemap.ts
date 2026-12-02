import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog/data";
import { site } from "@/lib/site";
import { testimonials } from "@/lib/proof";
import { buyingGuides } from "@/lib/buying-guides";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, industries } = await getCatalog();
  return [
    ...[
      "",
      "/products",
      "/industries",
      "/about",
      "/contact",
      "/wholesale",
      "/guides",
      "/privacy",
      "/terms",
      "/cookies",
      "/accessibility",
      ...(testimonials.length ? ["/testimonials"] : []),
    ].map((path) => ({ url: site.url + path })),
    ...products.map((p) => ({
      url: `${site.url}/products/${p.slug}`,
      lastModified: p.updatedAt,
    })),
    ...industries.map((i) => ({ url: `${site.url}/industries/${i.slug}` })),
    ...buyingGuides.map((guide) => ({ url: `${site.url}/guides/${guide.slug}`, lastModified: guide.updatedAt })),
  ];
}
