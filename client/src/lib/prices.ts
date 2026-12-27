// Price ranges in rupees, confirmed by the clinic on 27 December 2026.
// The service pages and their cost answers both read from here.

export interface Price {
  treatment: string;
  from: number;
  to: number;
  unit?: string;
}

const prices = {
  implant: { treatment: "Dental implant", from: 30000, to: 50000, unit: "per single implant" },
  rootCanal: { treatment: "Root canal treatment", from: 7000, to: 9000, unit: "per tooth" },
  crown: { treatment: "Dental crown", from: 3000, to: 30000, unit: "per tooth" },
  braces: { treatment: "Braces", from: 35000, to: 100000 },
  aligners: { treatment: "Invisalign or clear aligners", from: 70000, to: 300000 },
  cleaning: { treatment: "Teeth cleaning", from: 1000, to: 5000, unit: "per session" },
  whitening: { treatment: "Teeth whitening", from: 5000, to: 10000, unit: "per session" },
} satisfies Record<string, Price>;

const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const formatRange = (price: Price) => `${rupees(price.from)} to ${rupees(price.to)}`;

const describe = (price: Price) => [formatRange(price), price.unit].filter(Boolean).join(" ");

/** Ready-made text such as "₹7,000 to ₹9,000 per tooth" */
export const priceText = {
  implant: describe(prices.implant),
  rootCanal: describe(prices.rootCanal),
  crown: describe(prices.crown),
  braces: describe(prices.braces),
  aligners: describe(prices.aligners),
  cleaning: describe(prices.cleaning),
  whitening: describe(prices.whitening),
};

export const servicePrices: Record<string, Price[]> = {
  "dental-implants": [prices.implant],
  "root-canal-treatment": [prices.rootCanal, prices.crown],
  orthodontics: [prices.braces, prices.aligners],
  "general-dentistry": [prices.cleaning],
  "aesthetic-dentistry": [prices.whitening],
};
