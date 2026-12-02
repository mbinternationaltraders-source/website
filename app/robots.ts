import type { MetadataRoute } from "next";
import { isIndexableSite } from "@/lib/seo";
import { site } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  if (!isIndexableSite) return { rules: { userAgent: "*", disallow: "/" } };
  const privatePaths = ["/admin", "/api/", "/quote", "/thank-you"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      { userAgent: ["OAI-SearchBot", "PerplexityBot"], allow: "/", disallow: privatePaths },
      // Search visibility and permission to train foundation models are separate.
      { userAgent: "GPTBot", disallow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
