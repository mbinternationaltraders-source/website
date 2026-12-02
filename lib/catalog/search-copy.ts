import type { Product } from "./types";

// Search descriptions describe the listed component, not unverified stock or compatibility.
const copy: Record<string, { title: string; description: string }> = {
  "water-cooler-pump-lh1020": {
    title: "LH1020 Water Cooler Pump, 25 W",
    description: "LH1020 cooler pump: 25 W, maximum head 1.8 m and maximum flow 1,000 L/h. Confirm fit and request a wholesale quote from Gujranwala, Pakistan.",
  },
  "washing-machine-timer": {
    title: "Washing Machine Wash Timers | Wholesale",
    description: "Mechanical wash timers for semi-automatic washing machines. Send the model, terminals and timing range for a wholesale quote from Gujranwala, Pakistan.",
  },
  capacitors: {
    title: "Motor-Run Capacitors for Fans & Washers",
    description: "Request motor-run capacitors for fans, coolers and washing machines. Confirm µF, voltage, dimensions and terminals with our Gujranwala team.",
  },
  "ball-bearings": {
    title: "Deep Groove Ball Bearings | Wholesale",
    description: "Deep groove ball bearings for motors and appliances. Send the designation, dimensions, seal type and quantity for a wholesale quotation.",
  },
  "mini-fan-motor-ac-synchronous": {
    title: "220 V AC Synchronous Motor, 4 W",
    description: "AC synchronous motor for fan oscillation and cooler louvres: 220 V, 4 W, 2.5–3 RPM. Confirm shaft, rotation and mounting before ordering.",
  },
  "mini-fan-motor-dc-geared": {
    title: "12 V DC Geared Motor for Cooler Louvres",
    description: "12 V DC geared mini motor for cooler louvres and small fan mechanisms. Confirm speed, shaft and mounting for a wholesale quotation.",
  },
  "geyser-element": {
    title: "Geyser Immersion Heating Elements",
    description: "Request immersion heating elements for water geysers. Confirm wattage, voltage, thread or flange dimensions and length for your order.",
  },
  "heater-rod": {
    title: "Curved Quartz Heater Rods",
    description: "Curved quartz heating tubes for room heaters. Send the wattage, voltage, tube length, bend and terminal details for a wholesale quotation.",
  },
  "washer-buttons-and-switches": {
    title: "Washing Machine Rocker Switches",
    description: "2-position and 3-position rocker switches for washer panels. Confirm contact rating, terminal layout and panel cut-out with your quantity.",
  },
  "induction-cooker": {
    title: "Induction Cooker & Spare Parts Enquiries",
    description: "Enquire about induction cookers or spare parts. Send the model, power rating, required component and quantity so we can confirm the scope of supply.",
  },
};

export function productSearchCopy(product: Product) {
  return copy[product.slug] ?? {
    title: `${product.name}${product.model ? ` ${product.model}` : ""} Supplier`,
    description: product.summary,
  };
}
