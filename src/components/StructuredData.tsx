import * as React from "react";

import {
  COMPANY,
  COMPANY_ID,
  EMAIL,
  PHONE,
  SITE_URL,
  VAT_ID,
} from "@/config/config";

type TProps = NoChildren;

// https://schema.org/Electrician, read by search engines for local results
const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: COMPANY,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.png`,
  telephone: `+420${PHONE.replaceAll(" ", "")}`,
  email: EMAIL,
  taxID: COMPANY_ID,
  vatID: VAT_ID,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Luleč 62",
    postalCode: "683 03",
    addressLocality: "Luleč",
    addressCountry: "CZ",
  },
  areaServed: ["Brno", "Vyškov"],
};

export const StructuredData: React.FC<TProps> = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS) }}
  />
);
