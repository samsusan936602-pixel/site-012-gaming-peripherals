"use client";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, remove, updateQty, subtotal } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <ShoppingBag className="w-16 h-16 text-[var(--text-muted)] mx-auto mb-4" />
        <h1 className="font-display text-2xl font-bold text-[var(--text)] mb-2">Your cart is empty</h1>
        <p className="text-[var(--text-secondary)] mb-6">Browse our gear and find your next upgrade.</p>
        <Link href="/shop" className="btn-primary inline-flex items-center gap-2">Start Shopping <ArrowRight className="w-4 h-4" /></Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-8">Shopping Cart</h1>
      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 border-b border-[var(--border)] pb-4">
            <Image src={item.image} alt={item.title} width={96} height={96} sizes="96px" className="w-24 h-24 object-cover" style={{ borderRadius: "var(--radius-sm)" }} />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-[var(--text)]">{item.title}</h3>
              <p className="text-xs text-[var(--text-muted)]">{item.variantTitle}</p>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]"><Minus className="w-3 h-3" /></button>
                <span className="text-sm text-[var(--text)] w-8 text-center">{item.quantity}</span>
                <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]"><Plus className="w-3 h-3" /></button>
                <button onClick={() => remove(item.id)} className="ml-2 text-[var(--text-muted)] hover:text-[var(--danger)]"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <span className="font-bold text-[var(--accent)]">{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mb-4">
        <span className="text-[var(--text-secondary)]">Subtotal</span>
        <span className="text-2xl font-bold text-[var(--text)]">{formatPrice(subtotal())}</span>
      </div>
      <p className="text-xs text-[var(--text-muted)] mb-6">Shipping calculated at checkout</p>
      <Link href="/checkout" className="btn-primary w-full text-center block flex items-center justify-center gap-2">Proceed to Checkout <ArrowRight className="w-4 h-4" /></Link>
      <Link href="/shop" className="btn-ghost w-full text-center block mt-3">Continue Shopping</Link>
    </div>
  );
}
