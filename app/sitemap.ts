import type { MetadataRoute } from "next";
import { productsContent } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const productRoutes: MetadataRoute.Sitemap = productsContent.map((product) => ({
    url: `${siteUrl}/products/${product.slug}`,
    lastModified: now,
  }));

  return [{ url: siteUrl, lastModified: now }, ...productRoutes];
}
