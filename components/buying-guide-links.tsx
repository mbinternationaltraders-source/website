import Link from "next/link";
import type { BuyingGuide } from "@/lib/buying-guides";

export function BuyingGuideLinks({ guides }: { guides: BuyingGuide[] }) {
  if (!guides.length) return null;
  return (
    <div className="guide-grid">
      {guides.map((guide) => (
        <article className="guide-card" key={guide.slug}>
          <h3><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h3>
          <p>{guide.description}</p>
          <span aria-hidden="true">Read the guide →</span>
        </article>
      ))}
    </div>
  );
}
