import type { Product } from "./types";

// Titles front-load the part name and "Pakistan": local SERPs for these parts are retail marketplaces and
// Indian B2B directories, so a Pakistani wholesale supplier is the gap. Headings are the visible H1.
// Search descriptions describe the listed component, not unverified stock or compatibility.
const copy: Record<string, { title: string; heading: string; description: string }> = {
  "water-cooler-pump-lh1020": {
    title: "LH1020 Cooler Water Pump 25 W, Pakistan Supplier",
    heading: "LH1020 water cooler pump, 25 W",
    description: "LH1020 cooler pump: 25 W, maximum head 1.8 m and maximum flow 1,000 L/h. Confirm fit and request a wholesale quote from Gujranwala, Pakistan.",
  },
  "washing-machine-timer": {
    title: "Washing Machine Timer Supplier in Pakistan",
    heading: "Washing machine wash timer",
    description: "Mechanical wash timers for semi-automatic washing machines. Send the model, terminals and timing range for a wholesale quote from Gujranwala, Pakistan.",
  },
  capacitors: {
    title: "Fan & Washing Machine Capacitors, Pakistan Supplier",
    heading: "Motor-run capacitors for fans and washers",
    description: "Request motor-run capacitors for fans, coolers and washing machines. Confirm µF, voltage, dimensions and terminals with our Gujranwala team.",
  },
  "ball-bearings": {
    title: "Ball Bearings for Motors & Fans, Wholesale Pakistan",
    heading: "Deep groove ball bearings",
    description: "Deep groove ball bearings for motors and appliances. Send the designation, dimensions, seal type and quantity for a wholesale quotation.",
  },
  "mini-fan-motor-ac-synchronous": {
    title: "Cooler Swing Motor, 220 V AC Synchronous 4 W",
    heading: "Cooler swing motor, 220 V AC synchronous",
    description: "AC synchronous motor for fan oscillation and cooler louvres: 220 V, 4 W, 2.5–3 RPM. Confirm shaft, rotation and mounting before ordering.",
  },
  "mini-fan-motor-dc-geared": {
    title: "12 V DC Geared Motor for Cooler Louvres",
    heading: "12 V DC geared motor for cooler louvres",
    description: "12 V DC geared mini motor for cooler louvres and small fan mechanisms. Confirm speed, shaft and mounting for a wholesale quotation.",
  },
  "geyser-element": {
    title: "Geyser Heating Element Supplier in Pakistan",
    heading: "Geyser immersion heating element",
    description: "Request immersion heating elements for water geysers. Confirm wattage, voltage, thread or flange dimensions and length for your order.",
  },
  "heater-rod": {
    title: "Quartz Heater Rods, Wholesale Supplier Pakistan",
    heading: "Curved quartz heater rods",
    description: "Curved quartz heating tubes for room heaters. Send the wattage, voltage, tube length, bend and terminal details for a wholesale quotation.",
  },
  "washer-buttons-and-switches": {
    title: "Washing Machine Switches, Wholesale Pakistan",
    heading: "Washing machine rocker switches",
    description: "2-position and 3-position rocker switches for washer panels. Confirm contact rating, terminal layout and panel cut-out with your quantity.",
  },
  "induction-cooker": {
    title: "Induction Cooker & Spare Parts Enquiries",
    heading: "Induction cooker and spare parts",
    description: "Enquire about induction cookers or spare parts. Send the model, power rating, required component and quantity so we can confirm the scope of supply.",
  },
};

export function productSearchCopy(product: Product) {
  const name = `${product.name}${product.model ? ` ${product.model}` : ""}`;
  return copy[product.slug] ?? {
    title: `${name} Supplier in Pakistan`,
    heading: name,
    description: product.summary,
  };
}
