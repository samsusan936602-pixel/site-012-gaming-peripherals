"use client";
import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

function ShopContent() {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat") || "all";
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    const list = cat === "all" ? [...allProducts] : allProducts.filter((p) => p.categorySlug === cat);
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.reviewCount - a.reviewCount);
    return list;
  }, [cat, sort]);

  const activeCat = categories.find((c) => c.slug === cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="text-xs text-[var(--text-muted)] mb-4">
        <Link href="/" className="hover:text-[var(--accent)]">Home</Link> / <span className="text-[var(--text)]">{activeCat ? activeCat.name : "All Products"}</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-2">{activeCat ? activeCat.name : "All Gear"}</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-6">{activeCat?.description || "Browse our full catalog of gaming accessories and peripherals."}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => window.location.href = "/shop"} className={`tag-pill ${cat === "all" ? "active" : ""}`}>All ({allProducts.length})</button>
        {categories.map((c) => (
          <button key={c.slug} onClick={() => window.location.href = `/shop?cat=${c.slug}`} className={`tag-pill ${cat === c.slug ? "active" : ""}`}>
            {c.name} ({allProducts.filter((p) => p.categorySlug === c.slug).length})
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[var(--text-muted)]">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-brand text-sm">
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[var(--text-secondary)] mb-4">No products found.</p>
          <Link href="/shop" className="btn-primary">View All Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {filtered.map((p, i) => (
            <RevealOnScroll key={p.id} delay={(i % 4) * 0.05}>
              <ProductCard product={p} />
            </RevealOnScroll>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16"><div className="skeleton-shimmer h-96" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
