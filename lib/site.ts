/** Adres strony: domena produkcyjna na Vercelu, lokalnie localhost. */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const defaultOgImage = "/projekty/ramie-robotyczne/cover.jpg";
