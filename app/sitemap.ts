import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.domain + "/" },
    { url: site.domain + "/services" },
    { url: site.domain + "/privacy" },
  ];
}
