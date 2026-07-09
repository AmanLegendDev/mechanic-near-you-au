// data/serviceAreas.ts

export interface ServiceArea {
  slug: string;
  value: string;
  name: string;
  state: string;
  country: string;
  title: string;
  description: string;
}   

export const serviceAreas: ServiceArea[] = [
  {
    slug: "wyndham-vale",
    value: "WYNDHAM_VALE",
    name: "Wyndham Vale",
    state: "Victoria",
    country: "Australia",
    title: "Mobile Mechanic in Wyndham Vale",
    description:
      "Professional mobile mechanic services in Wyndham Vale, Victoria. Fast roadside assistance, diagnostics, battery replacement, servicing and repairs at your location.",
  },
  {
    slug: "werribee",
    value: "WERRIBEE",
    name: "Werribee",
    state: "Victoria",
    country: "Australia",
    title: "Mobile Mechanic in Werribee",
    description:
      "Reliable mobile mechanic services in Werribee, Victoria. We provide emergency roadside assistance, battery replacement, diagnostics and vehicle repairs.",
  },
  {
    slug: "hoppers-crossing",
    value: "HOPPERS_CROSSING",
    name: "Hoppers Crossing",
    state: "Victoria",
    country: "Australia",
    title: "Mobile Mechanic in Hoppers Crossing",
    description:
      "Trusted mobile mechanic in Hoppers Crossing offering fast on-site repairs, diagnostics, battery replacement and vehicle servicing.",
  },
  {
    slug: "tarneit",
    value: "TARNEIT",
    name: "Tarneit",
    state: "Victoria",
    country: "Australia",
    title: "Mobile Mechanic in Tarneit",
    description:
      "Expert mobile mechanic services in Tarneit. Emergency breakdown assistance, battery replacement, inspections and professional vehicle repairs.",
  },
  {
    slug: "point-cook",
    value: "POINT_COOK",
    name: "Point Cook",
    state: "Victoria",
    country: "Australia",
    title: "Mobile Mechanic in Point Cook",
    description:
      "Experienced mobile mechanic in Point Cook providing fast roadside assistance, diagnostics, servicing and vehicle repairs wherever you are.",
  },
  {
    slug: "eynesbury",
    value: "EYNESBURY",
    name: "Eynesbury",
    state: "Victoria",
    country: "Australia",
    title: "Mobile Mechanic in Eynesbury",
    description:
      "Professional mobile mechanic services in Eynesbury with convenient on-site repairs, diagnostics, servicing and emergency roadside assistance.",
  },
];