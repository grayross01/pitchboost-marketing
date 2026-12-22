/**
 * The free plan as structured data, said the same way wherever a page lists our
 * prices. Keep it in step with the Free card in lib/pricing-i18n.ts and with the
 * app's download rule (src/lib/download-access.ts there).
 */
export const FREE_OFFER = {
  "@type": "Offer",
  name: "Free",
  price: "0",
  priceCurrency: "USD",
  description: "One AI deck a month, up to 10 slides, shared as a link and downloaded free as a PowerPoint, a PDF or a Google Slides copy, with a small PitchBoost badge. No card.",
  url: "https://pitchboost.ai/pricing",
};
