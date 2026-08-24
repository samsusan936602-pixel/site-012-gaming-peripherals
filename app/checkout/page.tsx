"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, ArrowLeft, Lock, CreditCard } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { PaymentIcons } from "@/components/ui/PaymentIcons";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCartStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", address: "", city: "", state: "", zip: "", phone: "", shipping: "standard",
    cardName: "", cardNumber: "", cardExpiry: "", cardCvc: "",
  });

  const shippingCost = form.shipping === "overnight" ? siteConfig.shipping.overnightRate : form.shipping === "expedited" ? siteConfig.shipping.expeditedRate : subtotal() >= siteConfig.shipping.freeThreshold ? 0 : siteConfig.shipping.standardRate;
  const total = subtotal() + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    clear();
    setStep(4);
  };

  // Format card number with spaces
  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  // Format expiry MM/YY
  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  };

  if (items.length === 0 && step < 4) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-[var(--text)] mb-2">Your cart is empty</h1>
        <Link href="/shop" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-[var(--accent)] rgb-glow" style={{ borderRadius: "999px" }}>
          <Check className="w-8 h-8 text-[var(--accent)]" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[var(--text)] mb-2">Order Placed</h1>
        <p className="text-[var(--text-secondary)] mb-6">A confirmation email will be sent to {form.email || "your email"}.</p>
        <Link href="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-2">Checkout</h1>
      <div className="flex items-center gap-2 mb-8 text-sm flex-wrap">
        {[1, 2, 3].map((s) => (
          <span key={s} className={`px-3 py-1 ${step >= s ? "bg-[var(--accent)] text-black" : "text-[var(--text-muted)]"}`} style={{ borderRadius: "0px" }}>
            {s === 1 ? "Contact" : s === 2 ? "Shipping" : "Review & Pay"}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 1 && (
            <>
              <h2 className="font-display text-lg font-bold text-[var(--text)] mb-4">Contact Information</h2>
              <input type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-brand w-full" required />
              <input type="tel" placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-brand w-full" />
              <input type="text" placeholder="First name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="input-brand w-full" required />
              <input type="text" placeholder="Last name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="input-brand w-full" required />
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">Continue to Shipping <ArrowRight className="w-4 h-4" /></button>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="font-display text-lg font-bold text-[var(--text)] mb-4">Shipping Address</h2>
              <input type="text" placeholder="Street address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-brand w-full" required />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-brand w-full" required />
                <input type="text" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="input-brand w-full" required />
              </div>
              <input type="text" placeholder="ZIP code" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="input-brand w-full" required />
              <div className="space-y-2">
                <p className="text-sm font-bold text-[var(--text)]">Shipping Method</p>
                {[{ key: "standard", label: `Standard (${shippingCost === 0 ? "Free" : formatPrice(siteConfig.shipping.standardRate)})`, desc: "5-7 business days" },
                  { key: "expedited", label: formatPrice(siteConfig.shipping.expeditedRate), desc: "2-3 business days" },
                  { key: "overnight", label: formatPrice(siteConfig.shipping.overnightRate), desc: "Next business day" }].map((opt) => (
                  <label key={opt.key} className="flex items-center gap-3 border border-[var(--border)] p-3 cursor-pointer hover:border-[var(--accent)]" style={{ borderRadius: "var(--radius-sm)" }}>
                    <input type="radio" name="shipping" value={opt.key} checked={form.shipping === opt.key} onChange={(e) => setForm({ ...form, shipping: e.target.value })} className="accent-[var(--accent)]" />
                    <div><p className="text-sm text-[var(--text)]">{opt.label}</p><p className="text-xs text-[var(--text-muted)]">{opt.desc}</p></div>
                  </label>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setStep(1)} className="btn-ghost flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Back</button>
                <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">Review & Pay <ArrowRight className="w-4 h-4" /></button>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h2 className="font-display text-lg font-bold text-[var(--text)] mb-4">Review & Payment</h2>

              {/* Contact + Shipping summary */}
              <div className="border border-[var(--border)] p-4 mb-4" style={{ borderRadius: "var(--radius-sm)" }}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-sm font-bold text-[var(--text)]">{form.firstName} {form.lastName}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{form.email} · {form.phone}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{form.address}, {form.city}, {form.state} {form.zip}</p>
                  </div>
                  <button type="button" onClick={() => setStep(1)} className="text-xs text-[var(--accent)] link-underline">Edit</button>
                </div>
              </div>

              {/* Payment section */}
              <div className="border border-[var(--border)] p-4 mb-4" style={{ borderRadius: "var(--radius-sm)" }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-base font-bold text-[var(--text)] flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[var(--accent)]" /> Payment Method
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <Lock className="w-3 h-3" /> Secure
                  </div>
                </div>

                <div className="mb-3">
                  <label className="text-xs text-[var(--text-muted)] mb-1 block">Name on card</label>
                  <input type="text" placeholder="John Doe" value={form.cardName} onChange={(e) => setForm({ ...form, cardName: e.target.value })} className="input-brand w-full" required />
                </div>
                <div className="mb-3">
                  <label className="text-xs text-[var(--text-muted)] mb-1 block">Card number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" value={form.cardNumber} onChange={(e) => setForm({ ...form, cardNumber: formatCardNumber(e.target.value) })} className="input-brand w-full font-mono" maxLength={19} required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[var(--text-muted)] mb-1 block">Expiry (MM/YY)</label>
                    <input type="text" placeholder="12/28" value={form.cardExpiry} onChange={(e) => setForm({ ...form, cardExpiry: formatExpiry(e.target.value) })} className="input-brand w-full font-mono" maxLength={5} required />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--text-muted)] mb-1 block">CVC</label>
                    <input type="text" placeholder="123" value={form.cardCvc} onChange={(e) => setForm({ ...form, cardCvc: e.target.value.replace(/\D/g, "").slice(0, 4) })} className="input-brand w-full font-mono" maxLength={4} required />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border)]">
                  <p className="text-xs text-[var(--text-muted)] mb-2">We accept:</p>
                  <PaymentIcons />
                </div>
              </div>

              {/* Items summary */}
              <div className="space-y-2 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-[var(--text)]">{item.title} × {item.quantity}</span>
                    <span className="text-[var(--text-secondary)]">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setStep(2)} className="btn-ghost flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Back</button>
                <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2"><Lock className="w-4 h-4" /> Place Order — {formatPrice(total)}</button>
              </div>
            </>
          )}
        </form>

        <div className="border border-[var(--border)] p-6 h-fit" style={{ borderRadius: "var(--radius-lg)" }}>
          <h3 className="font-display text-lg font-bold text-[var(--text)] mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-[var(--text-secondary)] line-clamp-1">{item.title} × {item.quantity}</span>
                <span className="text-[var(--text)]">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--border)] pt-4 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-[var(--text-secondary)]">Subtotal</span><span className="text-[var(--text)]">{formatPrice(subtotal())}</span></div>
            <div className="flex justify-between text-sm"><span className="text-[var(--text-secondary)]">Shipping</span><span className="text-[var(--text)]">{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-[var(--text-secondary)]">Tax</span><span className="text-[var(--text)]">Calculated at next step</span></div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t border-[var(--border)]"><span className="text-[var(--text)]">Total</span><span className="text-[var(--accent)]">{formatPrice(total)}</span></div>
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--border)]">
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-2">
              <Lock className="w-3 h-3" /> 256-bit SSL encrypted checkout
            </div>
            <PaymentIcons />
          </div>
        </div>
      </div>
    </div>
  );
}