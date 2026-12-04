import { site } from "@/config/site";
export type Study = {
  title: string;
  industry?: string;
  market?: string;
  platform?: string;
  challenge?: string;
  objective?: string;
  strategy?: string;
  spend?: string;
  revenue?: string;
  roas?: string;
  costPerResult?: string;
  period?: string;
  screenshot?: { src: string; alt: string; width: number; height: number };
  learnings?: string;
};
// Add only approved, redacted work. Images are local paths under public/.
export const caseStudies: Study[] = [];
export const ventures = [
  {
    title: "Outrise Digital",
    role: "Founder & CEO",
    category: "Digital Marketing Agency",
    url: site.links.outrise,
    paragraphs: [
      "Outrise Digital was established with the intention of helping businesses receive better strategic guidance, clearer communication, and performance-focused marketing support.",
      "Its core focus is helping businesses approach digital marketing with a deeper understanding of their needs and growth opportunities.",
    ],
    areas: ["Meta Ads", "Google Ads", "TikTok Ads", "Marketing Strategy"],
  },
];
export const categories = [
  {
    title: "Facebook Videos",
    text: "Practical marketing insights, industry observations, and short educational videos.",
  },
  {
    title: "YouTube Videos",
    text: "In-depth discussions, marketing breakdowns, and practical business growth content.",
  },
  {
    title: "Marketing Articles",
    text: "Written insights, strategies, frameworks, and lessons from real marketing experience.",
  },
];
export type Insight = {
  title: string;
  category: string;
  url: string;
  date?: string;
  description?: string;
  thumbnail?: string;
};
export const insights: Insight[] = [];
