export const company = {
  name: "Tavrix LLC",
  legalName: "Tavrix LLC",
  domain: "tavrixllc.com",
  baseUrl: "https://tavrixllc.com",
  email: "info@tavrixllc.com",
  phone: "Not provided",
  address: "Not provided",
  workingHours: "Available by appointment",
  serverIp: "80.241.212.114",
  defaultLocale: "en",
  supportedLocales: ["en", "ar"] as const,
  socials: {
    linkedin: "",
    x: "",
    github: "",
  },
};

export type Locale = (typeof company.supportedLocales)[number];
