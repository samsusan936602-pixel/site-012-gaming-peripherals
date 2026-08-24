"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Trash2, X, Plus, Minus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const { items, isOpen, close, remove, updateQty, subtotal } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={close}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-lg max-h-[80vh] flex flex-col" style={{ borderRadius: "var(--radius-lg)" }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
              <h2 className="font-display text-lg font-bold text-[var(--text)]">Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})</h2>
              <button onClick={close} className="text-[var(--text-muted)] hover:text-[var(--text)]"><X className="w-5 h-5" /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4">
                <ShoppingBag className="w-12 h-12 text-[var(--text-muted)]" />
                <p className="text-[var(--text-secondary)]">Your cart is empty</p>
                <Link href="/shop" onClick={close} className="btn-primary">Start Shopping</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 pb-4 border-b border-[var(--border-light)]">
                      <Image src={item.image} alt={item.title} width={64} height={64} sizes="64px" className="w-16 h-16 object-cover" style={{ borderRadius: "var(--radius-sm)" }} />
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-[var(--text)] line-clamp-1">{item.title}</h3>
                        <p className="text-xs text-[var(--text-muted)]">{item.variantTitle}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]"><Minus className="w-3 h-3" /></button>
                          <span className="text-sm text-[var(--text)] w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]"><Plus className="w-3 h-3" /></button>
                          <button onClick={() => remove(item.id)} className="ml-auto text-[var(--text-muted)] hover:text-[var(--danger)]"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[var(--accent)]">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="p-5 border-t border-[var(--border)] space-y-3">
                  <div className="flex justify-between text-sm"><span className="text-[var(--text-secondary)]">Subtotal</span><span className="font-bold text-[var(--text)]">{formatPrice(subtotal())}</span></div>
                  <p className="text-xs text-[var(--text-muted)]">Shipping calculated at checkout</p>
                  <Link href="/checkout" onClick={close} className="btn-primary w-full text-center block">Checkout</Link>
                  <button onClick={close} className="btn-ghost w-full text-center">Continue Shopping</button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
