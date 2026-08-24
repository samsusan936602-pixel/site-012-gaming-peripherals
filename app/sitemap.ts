import { MetadataRoute } from "next";
import { allProducts } from "@/lib/data/products";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticPages = ["", "/shop", "/about", "/contact", "/faq", "/gear-guide", "/cart", "/checkout", "/search", "/login", "/register", "/privacy", "/terms", "/shipping", "/returns", "/refund", "/warranty", "/accessibility", "/cookie-policy", "/prop65"];
  const productPages = allProducts.map((p) => `/product/${p.id}`);

  return [...staticPages.map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.8 })), ...productPages.map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }))];
}