import type { Metadata } from "next";
import { site } from "./site";

// Public production pages must not depend on the sample-content launch flag.
// Preview deployments and local development remain excluded from search.
export function canIndexSite(nodeEnv?: string, vercelEnv?: string) {
  return nodeEnv === "production" && (!vercelEnv || vercelEnv === "production");
}
export const isIndexableSite = canIndexSite(process.env.NODE_ENV, process.env.VERCEL_ENV);

export function metadataFor(
  title: string,
  description: string,
  path: string,
): Metadata {
  const canonicalUrl = new URL(path, site.url).toString();
  const fullTitle = path === "/" ? `${site.name} | ${title}` : `${title} | ${site.name}`;
  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      type: "website",
      siteName: site.name,
      images: [
        {
          url: new URL("/opengraph-image", site.url).toString(),
          width: 1200,
          height: 630,
          alt: "MB International Traders — Components for manufacturers",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [new URL("/opengraph-image", site.url).toString()],
    },
  };
}

// Serialise structured data for a <script type="application/ld+json"> block. "<" becomes the JSON
// escape <, so catalogue text containing "</script>" can never end the script tag (stored XSS).
export const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
