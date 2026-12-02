import { site, whatsappLink } from "@/lib/site";

export function DirectEnquiry({ message }: { message?: string }) {
  const draft = message ??
    "Hello MB International Traders, I would like to discuss a wholesale requirement.\nProduct or part number:\nQuantity:\nCompany:\nDelivery city and country:";
  const email = `mailto:${site.email}?subject=${encodeURIComponent("Wholesale component enquiry")}&body=${encodeURIComponent(draft)}`;
  return (
    <div>
      <p>
        Send your requirements directly to our team. Include your company,
        product specifications, quantity, and delivery city and country.
      </p>
      <a className="button button-full" href={whatsappLink(draft)} target="_blank" rel="noopener noreferrer">
        Prepare WhatsApp enquiry
      </a>
      <a className="button button-outline button-full" style={{ marginTop: 12 }} href={email}>
        Prepare email enquiry
      </a>
      <p className="form-privacy">
        Opens a draft in WhatsApp or your email app. Review it and press Send there.
        Your request is not sent or saved by opening the draft.
      </p>
      <p>Prefer to call? <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></p>
    </div>
  );
}
