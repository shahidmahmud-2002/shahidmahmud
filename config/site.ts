export const site = {
  name: "Shahid Mahmud",
  domain: "https://shahidmahmud.com",
  title: "Shahid Mahmud | Performance Marketer & Content Creator",
  description:
    "Shahid Mahmud is a Performance Marketer and Content Creator based in Dhaka, Bangladesh, helping businesses grow through strategic marketing, media buying, and data-driven decisions.",
  role: "Performance Marketer & Content Creator",
  email: "dm.shahidmahmud@gmail.com",
  whatsapp: "+880 1537-608390",
  address: "Mirpur-11, Main Road, Dhaka, Bangladesh",
  location: "Dhaka, Bangladesh",
  hero: [
    "I'm a Performance Marketer focused on helping businesses grow through strategic marketing, data-driven decisions, and a deeper understanding of their customers.",
    "My approach goes beyond running ads. I understand the business first, identify what it needs, and develop marketing strategies that support measurable growth.",
  ],
  heroPortrait: "/images/shahid-mahmud.webp",
  aboutPortrait: "",
  links: {
    whatsapp: "https://wa.me/8801537608390",
    email: "mailto:dm.shahidmahmud@gmail.com",
    booking: "",
    outrise: "",
    facebookProfile: "",
    facebookPage: "",
    linkedin: "",
    youtube: "",
    instagram: "",
  },
  features: {
    caseStudies: true,
    newsletter: true,
    additionalVentures: false,
    additionalContentCategories: false,
    testimonials: false,
    freeResources: false,
  },
  tracking: {
    ga: process.env.NEXT_PUBLIC_GA_ID || "",
    gtm: process.env.NEXT_PUBLIC_GTM_ID || "",
    pixel: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
};
export const nav = [
  ["Home", "home"],
  ["About", "about"],
  ["Expertise", "expertise"],
  ["Services", "services"],
  ["Work", "work"],
  ["Insights", "insights"],
  ["Contact", "contact"],
] as const;

export function navHref(id: string, fromServices: boolean) {
  if (id === "services") return "/services";
  return (fromServices ? "/" : "") + "#" + id;
}
