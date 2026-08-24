import { siteConfig } from "@/config/site";
import { allProducts } from "@/lib/data/products";

export const metadata = { title: "About — GameForge" };

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl font-bold text-[var(--text)] mb-6">About GameForge</h1>
      <div className="prose-legal">
        <p className="text-[var(--text-secondary)]">GameForge is a curated online storefront for gaming accessories and peripherals. We source products from verified Shopify retailers and list technical specifications — materials, compatibility, dimensions — on every product page.</p>
        <h2 className="text-[var(--text)]">What We Sell</h2>
        <p className="text-[var(--text-secondary)]">Our catalog spans five categories: keycaps and switches, mousepads and deskpads, RGB lighting, controller grips, and audio accessories. Every product comes from a real Shopify store with verifiable product data and CDN-hosted imagery.</p>
        <h2 className="text-[var(--text)]">Our Approach</h2>
        <p className="text-[var(--text-secondary)]">We believe gamers deserve technical details, not marketing copy. Each product page lists the materials used (PBT, ABS, aluminum, silicone, etc.), compatibility information, and measured specifications. We do not fabricate reviews, ratings, or founding stories.</p>
        <h2 className="text-[var(--text)]">Product Sourcing</h2>
        <p className="text-[var(--text-secondary)]">Products are sourced from {allProducts.length} items across multiple verified Shopify retailers, including HyperX, Keychron, Glorious, NZXT, Gamakay, and others. Each product is categorized based on its title and category data from the source store.</p>
        <h2 className="text-[var(--text)]">Contact</h2>
        <p className="text-[var(--text-secondary)]">{siteConfig.legal.companyName}<br />{siteConfig.address.street}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />{siteConfig.phone}<br />{siteConfig.email}</p>
      </div>
    </div>
  );
}