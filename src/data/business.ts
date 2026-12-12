/**
 * Name, address and phone (NAP) plus map location — the single source for the
 * footer, the Contact page and the Organization/LocalBusiness JSON-LD.
 *
 * These must match the Google Business Profile exactly (place ID
 * 0x39eb19be697c9993:0x75f007ad4fb045ec). Local search compares the site, the
 * profile and directory listings; any drift between them weakens all three.
 * scripts/generate-feeds.mjs keeps a plain-JS copy for llms.txt — update both.
 */
export const business = {
  /** Brand name used across the site. */
  name: "Navya EdTech",
  /** Registered company name, as shown on the Google Business Profile. */
  legalName: "Navya Edtech Pvt. Ltd.",
  /** Other names people search for: the office sign reads "NAVYA". */
  alternateNames: ["Navya", "NavyaEdTech", "Navya Edtech Pvt. Ltd."],
  phone: {
    /** E.164, for tel: links and schema. */
    e164: "+9779747840213",
    display: "+977 974-7840213",
  },
  address: {
    street: "Gwarko",
    locality: "Lalitpur",
    region: "Bagmati Province",
    postalCode: "44700",
    country: "NP",
    countryName: "Nepal",
  },
  /** Pin from the Google Business Profile. */
  geo: { latitude: 27.6601145, longitude: 85.332735 },
  /** Stable link to the Google Maps listing (CID form of the place ID). */
  mapsUrl: "https://www.google.com/maps?cid=8498300937795814892",
} as const;

export const businessAddressLine = `${business.address.street}, ${business.address.locality} ${business.address.postalCode}, ${business.address.countryName}`;
export const businessPhoneHref = `tel:${business.phone.e164}`;
