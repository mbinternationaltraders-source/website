export type BuyingGuide = {
  slug: string;
  title: string;
  /** Shorter search title; the full title stays the visible H1. */
  seoTitle?: string;
  description: string;
  intro: string;
  productSlugs: string[];
  industrySlugs: string[];
  updatedAt: string;
  sections: { heading: string; paragraphs: string[]; checklist?: string[] }[];
  enquiry: string;
};

// Procurement guidance based on the published catalogue. Unknown ratings remain unknown.
// One guide per buying task; do not create duplicate pages for cities or keyword variants.
export const buyingGuides: BuyingGuide[] = [
  {
    slug: "lh1020-cooler-pump-buying-guide",
    title: "LH1020 cooler pump: specifications and buying checks",
    seoTitle: "LH1020 Cooler Pump Specs & Buying Checklist",
    description: "Check the LH1020 pump's listed 25 W rating, maximum head and flow, then prepare the installation details needed for a wholesale quotation.",
    intro: "The LH1020 is a submersible water-circulation pump listed for evaporative air coolers. Before buying a replacement or ordering a batch, match the labelled ratings and physical connections to the cooler. A model name alone does not confirm the whole installation.",
    productSlugs: ["water-cooler-pump-lh1020"],
    industrySlugs: ["cooler"],
    updatedAt: "2026-12-02",
    sections: [
      {
        heading: "What the listed LH1020 ratings tell you",
        paragraphs: ["Our catalogue records the packaging ratings as 25 W power, 1.8 m maximum head and 1,000 litres per hour maximum flow. Maximum head and maximum flow are separate limits: the listing does not promise 1,000 litres per hour at a height of 1.8 metres.", "We have not published a performance curve for this pump. If your assembly requires a particular flow at a particular height, include both figures in the enquiry and request confirmation. Do not size a production order from the two maximum figures alone."],
      },
      {
        heading: "Match the cooler, hose and electrical supply",
        paragraphs: ["The catalogue does not yet confirm supply voltage, outlet dimensions or cable length. The 25 W power rating does not identify the supply voltage. Photograph the label on the required pump and describe where it will fit in the cooler."],
        checklist: ["Cooler make and model, plus the pump's complete label and model marking.", "Required supply voltage and frequency from the equipment documentation.", "Hose connection and outlet dimensions, with a ruler visible in the photograph.", "Space available for the pump, mounting arrangement and cable-length requirement.", "Required water delivery and installation height if specified by the cooler manufacturer."],
      },
      {
        heading: "Preparing a wholesale pump enquiry",
        paragraphs: ["For a batch order, identify the approved sample or exact specification against which the goods should be checked. State whether every pump needs the same connection and cable arrangement, and separate any different variants into their own order lines.", "Include quantity, delivery city and country, required date and packing requirements. MB International Traders confirms availability, minimum order and delivery terms for the actual requirement. International enquiries are welcome; shipment arrangements and any destination requirements must be agreed before ordering."],
      },
      {
        heading: "Can a similar-looking pump be substituted?",
        paragraphs: ["Appearance, wattage or a similar model number does not establish a suitable replacement. Ask for confirmation of the actual label, connections and required performance before approving a substitute. This guide helps prepare a purchasing enquiry; installation and electrical checks belong with a qualified technician."],
      },
    ],
    enquiry: "Hello, I need an LH1020 cooler pump quotation. Quantity: __. Cooler model: __. Required voltage/frequency: __. Hose/outlet dimensions: __. Required flow and height: __. Cable length: __. Delivery city/country: __. Required date: __. I will attach the pump label and connection photos.",
  },
  {
    slug: "identify-washing-machine-timer",
    title: "How to identify a washing machine timer for an order",
    seoTitle: "How to Identify a Washing Machine Timer",
    description: "Prepare a washing machine timer enquiry with the appliance model, wash or spin function, timing range, terminal layout and mounting measurements.",
    intro: "A useful washing machine timer enquiry identifies the appliance, the timer's function and its physical and electrical details. Sending only a wire count or a photograph of the front knob leaves important questions unanswered. Use this guide to prepare a replacement or wholesale order.",
    productSlugs: ["washing-machine-timer", "washer-buttons-and-switches"],
    industrySlugs: ["washing-machine"],
    updatedAt: "2026-12-02",
    sections: [
      {
        heading: "Start with the appliance and timer function",
        paragraphs: ["Write down the washing machine make, full model and the part number or markings on the original timer. State whether you need a wash timer or a spin timer. Our current timer listing describes a mechanical wash timer for semi-automatic washers; a request for another type needs separate confirmation.", "For manufacturing requirements, send the assembly specification or an approved sample reference. For replacement requirements, use the machine documentation and the existing part's markings. A brand name by itself is not a compatibility specification."],
      },
      {
        heading: "Prepare a photo and measurement set",
        paragraphs: ["Ask a qualified technician to obtain photographs of any internal component. Do not open or work on a powered appliance to collect these details. Clear, labelled images reduce the need for repeated questions."],
        checklist: ["A readable photograph of the timer label, including any part number and contact rating.", "The terminal side, showing terminal markings and their arrangement.", "The timing range and wash or spin function required by the machine.", "Mounting-bracket dimensions and hole spacing.", "Shaft length, shaft shape and the way the control knob attaches.", "A separate picture of each variant if ordering more than one timer."],
      },
      {
        heading: "Why a wire count is not enough",
        paragraphs: ["Two timers described with the same number of wires can still differ in their terminal arrangement, timing function or mounting. We therefore check the complete requirement instead of treating a phrase such as '6-wire timer' as proof of fit.", "We do not publish a universal washer-brand compatibility list or a confirmed timing range for this catalogue item. Those details need to be established for the quoted variant. This page is an identification checklist, not a wiring diagram or installation instruction."],
      },
      {
        heading: "Keep bulk-order variants separate",
        paragraphs: ["Create one enquiry line per timer specification, with a photo reference and quantity. If you also need panel switches, list their contact function, terminal layout and panel cut-out separately; timer details do not identify the switch.", "Send the destination country and city, required date and any packaging requirements with the list. The quotation should confirm the exact variant, quantity, minimum order, availability and delivery terms before you approve the order."],
      },
    ],
    enquiry: "Hello, I need a washing machine timer quotation. Machine make/model: __. Wash or spin function: __. Timer marking: __. Timing range/contact rating: __. Terminal layout: __. Shaft/mounting dimensions: __. Quantity per variant: __. Delivery city/country: __. I will attach label, terminal and mounting photos.",
  },
  {
    slug: "motor-run-capacitor-ordering-checklist",
    title: "Motor-run capacitor specifications: an ordering checklist",
    seoTitle: "Motor-Run Capacitor Specs: Ordering Checklist",
    description: "Read the details needed for a motor-run capacitor quote: capacitance in µF, voltage, tolerance, frequency, dimensions, terminals and application.",
    intro: "For a motor-run capacitor enquiry, send the complete label and the equipment requirement. Capacitance, voltage and case shape are separate details; none of them alone confirms a replacement. Our catalogue covers motor-run capacitor enquiries for fans, coolers and washing machines.",
    productSlugs: ["capacitors"],
    industrySlugs: ["fan", "cooler", "washing-machine"],
    updatedAt: "2026-12-02",
    sections: [
      {
        heading: "Record the full electrical specification",
        paragraphs: ["Copy the capacitance in microfarads (µF), the voltage rating including its AC or DC marking, tolerance and frequency from the part label and equipment documentation. Include the part number or series where available. A value written only as '450 V' or '3 µF' is an incomplete enquiry.", "Identify whether the equipment requires a motor-run or motor-start capacitor. Our listed category is motor-run capacitors; other types or applications must be discussed separately. Do not approve a different type or rating without the equipment documentation or a qualified technician's confirmation."],
      },
      {
        heading: "Check the case, connections and mounting",
        paragraphs: ["A photograph of the label should be accompanied by dimensions and a view of the leads or terminals. These details help establish whether the proposed part can fit the assembly and connect as specified."],
        checklist: ["Body length and diameter, or all relevant dimensions for a non-round case.", "Lead length or terminal style, number and spacing.", "Mounting stud, bracket or other fixing arrangement.", "Space limits inside the appliance or control enclosure.", "Equipment model and any manufacturer part reference."],
      },
      {
        heading: "Request the exact variant for a wholesale order",
        paragraphs: ["Keep different capacitance values and connection styles on separate lines, even if the cases look similar. Put the required quantity next to each specification and attach a labelled photograph or drawing for each variant.", "The website does not promise a particular capacitance range, voltage variant, certification, stock level or minimum order. Ask the team to confirm the specification and supporting documentation for the quoted part. Competitor listings or markings on another brand are not evidence of what this catalogue item includes."],
      },
      {
        heading: "Before accepting a quotation",
        paragraphs: ["Check that the quotation identifies the electrical rating, physical format and quantity for every line. Include your delivery country and city, required date, and any packing or documentation needs at the enquiry stage.", "Have a qualified technician identify and handle capacitors inside equipment. This purchasing guide does not provide discharge, testing or installation instructions. If a label is unreadable, send the equipment reference and ask for identification rather than guessing the rating."],
      },
    ],
    enquiry: "Hello, I need motor-run capacitors. Application/equipment model: __. Capacitance (µF): __. Voltage and AC/DC marking: __. Tolerance/frequency: __. Body dimensions: __. Leads/terminals/mounting: __. Quantity per rating: __. Delivery city/country: __. Required date: __. I will attach the label and dimension photos.",
  },
];

export function getBuyingGuide(slug: string) {
  return buyingGuides.find((guide) => guide.slug === slug);
}

export function guidesForProduct(slug: string) {
  return buyingGuides.filter((guide) => guide.productSlugs.includes(slug));
}

export function guidesForIndustry(slug: string) {
  return buyingGuides.filter((guide) => guide.industrySlugs.includes(slug));
}
