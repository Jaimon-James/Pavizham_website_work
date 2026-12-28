import type { MetadataRoute } from "next";
import { categoryHref, productHref } from "@/lib/catalog";
import { productCategories, productsContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = ["", "/products", "/our-story", "/wellness", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
  }));

  const catalogRoutes: MetadataRoute.Sitemap = [
    ...productCategories.map(categoryHref),
    ...productsContent.map(productHref),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
  }));

  return [...pages, ...catalogRoutes];
}
