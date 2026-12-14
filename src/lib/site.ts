// Business details shown around the site.


export const site = {
  name: "Engravo",
  shipDays: "2 to 3",
  contactEmail: "hello@example.com",
  year: 2026,
  // Flat shipping charged in Stripe Checkout (US only for now). Placeholder amount.
  shippingCents: 599,
  shippingCountries: ["US"] as const,
} as const;
