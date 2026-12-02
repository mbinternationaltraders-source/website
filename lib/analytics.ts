// Reduce contact destinations to a fixed label; never send message drafts or contact details.
export function contactMethod(href: string): "whatsapp" | "email" | "phone" | null {
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";
  try {
    const url = new URL(href);
    return url.protocol === "https:" && url.hostname === "wa.me" ? "whatsapp" : null;
  } catch {
    return null;
  }
}

export function referrerOrigin(referrer: string): string {
  try { return new URL(referrer).origin; } catch { return ""; }
}
