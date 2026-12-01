import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { industries } from "@/lib/industries";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/branze", "/proces", "/blog", "/kontakt"].map((p) => ({
    url: `${site.url}${p}`,
  }));
  return [
    ...pages,
    ...industries.map((i) => ({ url: `${site.url}/branze/${i.slug}` })),
    ...getAllPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
