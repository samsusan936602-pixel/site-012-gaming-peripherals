"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowLeft, Check, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/format";
import { allProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";

interface Product {
  id: string; title: string; handle: string; price: number; compareAtPrice?: number;
  images: string[]; categorySlug: string; description: string; vendor: string;
  variants: { id: string; title: string; price: number; available: boolean; material: string; size: string; image?: string }[];
  reviewCount: number; reviews: never[]; sku: string; materials: string;
  specs: { label: string; value: string }[];
}

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(() => {
    const idx = product.variants.findIndex((v) => v.available);
    return idx >= 0 ? idx : 0;
  });
  const [qty, setQty] = useState(1);
  const add = useCartStore((s) => s.add);
  const { toast } = useToast();

  const variant = product.variants[selectedVariantIdx];
  const related = allProducts.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    if (!variant.available) return;
    add({
      id: `${product.id}-${variant.id}`,
      productId: product.id,
      title: product.title,
      price: variant.price,
      image: variant.image || product.images[0],
      variantId: variant.id,
      variantTitle: variant.title,
    }, qty);
    toast(`${product.title} added to cart`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <div className="card-brand relative overflow-hidden mb-4" style={{ aspectRatio: "1/1" }}>
            <Image src={product.images[selectedImage] || product.images[0]} alt={product.title} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {product.images.slice(0, 6).map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)} className={`relative flex-shrink-0 w-20 h-20 border-2 overflow-hidden ${i === selectedImage ? "border-[var(--accent)]" : "border-[var(--border)]"}`} style={{ borderRadius: "var(--radius-sm)" }}>
                  <Image src={img} alt={`${product.title} ${i + 1}`} fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">{product.vendor}</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)] mb-3">{product.title}</h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl font-bold text-[var(--accent)]">{formatPrice(variant.price)}</span>
            {product.compareAtPrice && <span className="text-lg text-[var(--text-muted)] line-through">{formatPrice(product.compareAtPrice)}</span>}
          </div>
          <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">{product.description}</p>

          {product.variants.length > 1 && (
            <div className="mb-6">
              <p className="text-sm font-bold text-[var(--text)] mb-2">Variant: <span className="text-[var(--text-secondary)] font-normal">{variant.title}</span></p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button key={v.id} onClick={() => setSelectedVariantIdx(i)} disabled={!v.available}
                    className={`tag-pill ${i === selectedVariantIdx ? "active" : ""} ${!v.available ? "opacity-40 cursor-not-allowed" : ""}`}>
                    {v.title} {!v.available && "(Out)"}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm text-[var(--text-muted)]">Material: <span className="text-[var(--text)]">{variant.material}</span></span>
            <span className="text-[var(--border)]">|</span>
            <span className="text-sm text-[var(--text-muted)]">Size: <span className="text-[var(--text)]">{variant.size}</span></span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-[var(--border)]" style={{ borderRadius: "var(--radius-sm)" }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-[var(--text)] hover:text-[var(--accent)]">−</button>
              <span className="px-4 text-[var(--text)] font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-[var(--text)] hover:text-[var(--accent)]">+</button>
            </div>
            <button onClick={handleAdd} disabled={!variant.available} className="btn-primary flex-1 flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" /> {variant.available ? "Add to Cart" : "Sold Out"}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6 text-center">
            <div className="border border-[var(--border)] p-3" style={{ borderRadius: "var(--radius-sm)" }}>
              <Truck className="w-5 h-5 text-[var(--accent)] mx-auto mb-1" />
              <p className="text-xs text-[var(--text-muted)]">Free Ship $75+</p>
            </div>
            <div className="border border-[var(--border)] p-3" style={{ borderRadius: "var(--radius-sm)" }}>
              <RotateCcw className="w-5 h-5 text-[var(--accent)] mx-auto mb-1" />
              <p className="text-xs text-[var(--text-muted)]">7-Day Returns</p>
            </div>
            <div className="border border-[var(--border)] p-3" style={{ borderRadius: "var(--radius-sm)" }}>
              <ShieldCheck className="w-5 h-5 text-[var(--accent)] mx-auto mb-1" />
              <p className="text-xs text-[var(--text-muted)]">Specs Verified</p>
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-4">
            <p className="text-xs text-[var(--text-muted)] mb-2">SKU: <span className="text-[var(--text-secondary)] font-mono">{product.sku}</span></p>
            <p className="text-xs text-[var(--text-muted)] mb-2">Materials: <span className="text-[var(--text-secondary)]">{product.materials}</span></p>
            <div className="mt-4">
              <p className="text-xs font-bold text-[var(--text)] uppercase tracking-wider mb-2">Specifications</p>
              <div className="grid grid-cols-2 gap-2">
                {product.specs.map((s, i) => (
                  <div key={i} className="flex justify-between text-xs border-b border-[var(--border-light)] py-1">
                    <span className="text-[var(--text-muted)]">{s.label}</span>
                    <span className="text-[var(--text)]">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-[var(--text)] mb-6">Related Gear</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
