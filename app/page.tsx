"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, RotateCcw, Percent, ShieldCheck, ArrowRight, Clock, Zap, Cpu } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { ProductCard } from "@/components/product/ProductCard";
import { allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";
import heroLoadout from "@/public/images/marketing/gameforge-loadout-hero.png";
import forgeStory from "@/public/images/marketing/gameforge-forge-story.png";

export default function HomePage() {
  const [featured, setFeatured] = useState<typeof allProducts>([]);

  useEffect(() => {
    setFeatured(allProducts.slice(0, 4));
  }, []);

  const guides = [
    { title: "Choosing Your First Custom Keycaps", excerpt: "PBT vs ABS, profiles explained, and where to start.", time: "6 min read", cat: "keycaps-switches" },
    { title: "RGB Lighting Setup Guide", excerpt: "Sync ICUE, Razer Synapse, and standalone controllers.", time: "8 min read", cat: "rgb-lighting" },
    { title: "Mousepad Size: Does It Matter?", excerpt: "XL vs standard, cloth vs hard, and stitch quality.", time: "5 min read", cat: "mousepads-deskpads" },
  ];

  return (
    <>
      {/* 1. Hero — Full-width dynamic */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <Image src={heroLoadout} alt="" fill priority sizes="100vw" className="object-cover object-center lg:object-right" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, #0D0D0D 0%, rgba(13, 13, 13, 0.94) 33%, rgba(13, 13, 13, 0.56) 58%, rgba(13, 13, 13, 0.22) 100%)" }} />
        <div className="absolute inset-0 cyber-grid-bg opacity-60" />
        <div className="absolute inset-0 radial-mesh" />
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-[var(--accent)] rounded-full filter blur-[120px] opacity-10" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-[var(--accent)] rounded-full filter blur-[150px] opacity-5" />
        <div className="scan-line" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}>
              <span className="inline-block text-xs font-bold text-[var(--accent)] uppercase tracking-[0.2em] mb-4 border border-[var(--accent-soft)] px-3 py-1" style={{ borderRadius: "0px" }}>
                Competitive Gear · Curated
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--text)] leading-[0.95] mb-6">
              GEAR UP.<br />
              <span className="text-[var(--accent)]" style={{ textShadow: "0 0 40px var(--accent-glow-strong)" }}>GAME ON.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="text-lg text-[var(--text-secondary)] mb-8 max-w-lg">
              Keycaps, mousepads, RGB lighting, controller grips, and audio accessories. Materials and specs listed on every product page. Built for competitive performance.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary text-base flex items-center gap-2">
                Shop All Gear <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/shop?cat=keycaps-switches" className="btn-ghost text-base">Browse Keycaps</Link>
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[var(--accent)] to-transparent" />
        </motion.div>
      </section>

      {/* 2. Trust Bar */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-secondary)] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free US Shipping", desc: "On orders $75+" },
              { icon: RotateCcw, title: "7-Day Returns", desc: "Hassle-free policy" },
              { icon: Percent, title: "50-65% Margins", desc: "Competitive pricing" },
              { icon: ShieldCheck, title: "Specs Verified", desc: "Materials listed" },
            ].map((item, i) => (
              <RevealOnScroll key={i} delay={i * 0.1} className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center border border-[var(--accent-soft)]" style={{ borderRadius: "var(--radius-sm)" }}>
                  <item.icon className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--text)]">{item.title}</p>
                  <p className="text-xs text-[var(--text-muted)]">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Category Grid Collage */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text)] mb-2">Browse by Category</h2>
            <p className="text-[var(--text-secondary)] mb-12">Five categories. 151 products. All with verified specs.</p>
          </RevealOnScroll>
          <div className="bento-grid">
            {categories.map((cat, i) => {
              const product = allProducts.find((p) => p.categorySlug === cat.slug);
              const img = product?.images[0] || "";
              const isLarge = i === 0;
              return (
                <RevealOnScroll key={cat.slug} delay={i * 0.1}>
                  <Link href={`/shop?cat=${cat.slug}`} className="card-brand group relative overflow-hidden h-full flex items-end p-6" style={{ minHeight: isLarge ? "408px" : "200px" }}>
                    {img && <Image src={img} alt={cat.name} fill sizes={isLarge ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"} className="object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-500" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/60 to-transparent" />
                    <div className="relative z-10">
                      <h3 className={`font-display font-bold text-[var(--text)] mb-1 ${isLarge ? "text-2xl" : "text-lg"}`}>{cat.name}</h3>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{cat.description}</p>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--accent)] mt-2 font-bold">
                        {allProducts.filter((p) => p.categorySlug === cat.slug).length} products <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Products — Asymmetric */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text)] mb-2">Featured Gear</h2>
              <p className="text-[var(--text-secondary)]">Hand-picked from our latest drops.</p>
            </div>
            <Link href="/shop" className="text-sm text-[var(--accent)] font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealOnScroll>
          <div className="asym-grid">
            {featured.map((p, i) => (
              <RevealOnScroll key={p.id} delay={i * 0.1} className={i === 0 ? "" : ""}>
                <ProductCard product={p} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Guides */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text)] mb-2">Gear Guides</h2>
            <p className="text-[var(--text-secondary)] mb-12">Practical breakdowns without the marketing fluff.</p>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.map((g, i) => {
              const product = allProducts.find((p) => p.categorySlug === g.cat);
              return (
                <RevealOnScroll key={i} delay={i * 0.1}>
                  <Link href={`/gear-guide`} className="card-brand group block overflow-hidden h-full">
                    {product?.images[0] && (
                      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)]">
                        <Image src={product.images[0]} alt={g.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
                        <Clock className="w-3 h-3" /> {g.time}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[var(--text)] mb-2 group-hover:text-[var(--accent)] transition-colors">{g.title}</h3>
                      <p className="text-sm text-[var(--text-secondary)]">{g.excerpt}</p>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Brand Proof */}
      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="font-display text-3xl font-bold text-[var(--text)] mb-12 text-center">Why GameForge</h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Cpu, title: "Brands Carried", desc: "HyperX, Keychron, Glorious, NZXT, Gamakay, and 10+ more verified Shopify stores." },
              { icon: Zap, title: "Specs Verified", desc: "Every product page lists materials, compatibility, and technical specifications." },
              { icon: ShieldCheck, title: "Materials Listed", desc: "PBT, ABS, aluminum, silicone — material composition on every variant." },
            ].map((item, i) => (
              <RevealOnScroll key={i} delay={i * 0.15} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-[var(--accent-soft)] rgb-glow" style={{ borderRadius: "var(--radius-sm)" }}>
                  <item.icon className="w-8 h-8 text-[var(--accent)]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--text)] mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-xs mx-auto">{item.desc}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Brand Story */}
      <section className="relative py-32 overflow-hidden">
        <Image src={forgeStory} alt="" fill sizes="100vw" className="object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-[rgba(13,13,13,0.75)]" />
        <div className="absolute inset-0 cyber-grid-bg opacity-30" />
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-[var(--accent)] rounded-full filter blur-[140px] opacity-8" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <span className="text-xs font-bold text-[var(--accent)] uppercase tracking-[0.2em] mb-4 block">Our Approach</span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text)] mb-6">
              Curated competitive gear.<br />
              <span className="text-[var(--accent)]">No fluff.</span>
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-4 max-w-2xl mx-auto">
              GameForge sources peripherals from verified Shopify retailers. We list materials, specs, and compatibility on every product page — because gamers need technical details, not marketing copy.
            </p>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              From PBT keycap profiles to SMD5050 LED specifications, we publish the data that matters for building your setup.
            </p>
            <Link href="/about" className="btn-ghost mt-8 inline-flex items-center gap-2">Read More <ArrowRight className="w-4 h-4" /></Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="py-24 bg-[var(--bg-secondary)] border-t border-[var(--border)]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <RevealOnScroll>
            <h2 className="font-display text-3xl font-bold text-[var(--text)] mb-4">Join the Forge</h2>
            <p className="text-[var(--text-secondary)] mb-6">Gear drops, restock alerts, and setup tips. No spam.</p>
            <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" className="input-brand flex-1" required />
              <button type="submit" className="btn-primary px-6">Subscribe</button>
            </form>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
