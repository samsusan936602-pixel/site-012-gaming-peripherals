"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/format";

interface Product { id: string; title: string; price: number; compareAtPrice?: number; images: string[]; categorySlug: string; variants: { id: string; title: string; price: number; available: boolean; material: string; size: string; image?: string }[]; }

export function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const add = useCartStore((s) => s.add);
  const { toast } = useToast();
  const availableVariant = product.variants.find((v) => v.available);

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!availableVariant) return;
    add({
      id: `${product.id}-${availableVariant.id}`,
      productId: product.id,
      title: product.title,
      price: availableVariant.price,
      image: availableVariant.image || product.images[0],
      variantId: availableVariant.id,
      variantTitle: availableVariant.title,
    });
    toast(`${product.title} added to cart`);
  };

  return (
    <motion.div
      className="card-brand h-full flex flex-col cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
    >
      <Link href={`/product/${product.id}`} className="flex flex-col h-full">
        <div className="relative aspect-square overflow-hidden bg-[var(--bg-secondary)]">
          <Image
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-opacity duration-300"
          />
          {product.compareAtPrice && (
            <span className="absolute top-2 left-2 bg-[var(--accent)] text-black text-xs font-bold px-2 py-1" style={{ borderRadius: "0px" }}>
              SALE
            </span>
          )}
          {availableVariant && (
            <button
              onClick={quickAdd}
              className="absolute bottom-2 right-2 bg-[var(--accent)] text-black w-10 h-10 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300"
              style={{ borderRadius: "999px" }}
              aria-label="Quick add to cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          )}
          {!availableVariant && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-[var(--danger)] font-bold text-sm">SOLD OUT</span>
            </div>
          )}
        </div>
        <div className="p-4 flex flex-col flex-1">
          <p className="text-xs text-[var(--text-muted)] mb-1 uppercase tracking-wider">{product.variants.length} variant{product.variants.length > 1 ? "s" : ""}</p>
          <h3 className="text-sm font-medium text-[var(--text)] line-clamp-2 mb-2 flex-1">{product.title}</h3>
          <div className="flex items-center gap-2 mt-auto">
            <span className="text-lg font-bold text-[var(--accent)]">{formatPrice(product.price)}</span>
            {product.compareAtPrice && <span className="text-sm text-[var(--text-muted)] line-through">{formatPrice(product.compareAtPrice)}</span>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
