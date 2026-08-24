"use client";
import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { allProducts } from "@/lib/data/products";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [input, setInput] = useState(query);

  const results = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return allProducts.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.categorySlug.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-6">Search</h1>
      <form onSubmit={(e) => { e.preventDefault(); window.location.href = `/search?q=${encodeURIComponent(input)}`; }} className="flex gap-2 mb-8">
        <input type="text" placeholder="Search for gear..." value={input} onChange={(e) => setInput(e.target.value)} className="input-brand flex-1" autoFocus />
        <button type="submit" className="btn-primary px-6 flex items-center gap-2"><Search className="w-4 h-4" /> Search</button>
      </form>
      {query && (
        <p className="text-sm text-[var(--text-muted)] mb-6">{results.length} result{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;</p>
      )}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : query ? (
        <div className="text-center py-16">
          <p className="text-[var(--text-secondary)] mb-4">No products found.</p>
          <Link href="/shop" className="btn-primary">View All Products</Link>
        </div>
      ) : null}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16"><div className="skeleton-shimmer h-96" /></div>}>
      <SearchContent />
    </Suspense>
  );
}