import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

// The site is a single page; projects are shown as cards on it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, priority: 1 }];
}
