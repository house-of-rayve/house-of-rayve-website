import { listProducts } from "@/lib/products";
import { POSTS } from "@/lib/journal";
import { siteUrl } from "@/lib/site";
import { LOOKBOOK_ENABLED, TRY_ON_ENABLED } from "@/lib/constants";

export default async function sitemap() {
  const products = await listProducts();
  const pages = ["", "/shop", ...(LOOKBOOK_ENABLED ? ["/lookbook"] : []), ...(TRY_ON_ENABLED ? ["/try-on"] : []), "/about", "/journal", "/contact", "/terms", "/privacy", "/refund-policy", "/shipping-policy"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
  return [
    ...pages,
    ...POSTS.map((p) => ({ url: `${siteUrl}/journal/${p.slug}`, lastModified: p.updated ?? p.date, changeFrequency: "monthly", priority: 0.6 })),
    ...products.map((p) => ({ url: `${siteUrl}/product/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "weekly", priority: 0.8, images: p.images.slice(0, 1).map((src) => (src.startsWith("http") ? src : `${siteUrl}${src}`)) })),
  ];
}
