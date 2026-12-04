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

// One business entity, referenced by @id from every page that mentions it. Only owner-confirmed
// facts from lib/site.ts go here: no ratings, prices or coordinates that have not been verified.
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: "M.B International Traders",
    url: `${site.url}/`,
    image: new URL("/opengraph-image", site.url).toString(),
    logo: `${site.url}/icon.svg`,
    telephone: site.phoneE164,
    email: site.email,
    sameAs: [site.facebook],
    parentOrganization: { "@id": `${site.url}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: "Punjab",
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: `https://www.google.com/maps?q=${encodeURIComponent(`${site.address.plusCode} ${site.address.city}`)}`,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "17:00",
    },
    areaServed: { "@type": "Country", name: "Pakistan" },
    knowsAbout: [
      "Cooler water pumps",
      "Fan motors",
      "Motor-run capacitors",
      "Ball bearings",
      "Washing machine timers",
      "Heater rods",
      "Geyser heating elements",
    ],
  };
}

// Serialise structured data for a <script type="application/ld+json"> block. "<" becomes the JSON
// escape <, so catalogue text containing "</script>" can never end the script tag (stored XSS).
export const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
