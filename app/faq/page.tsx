"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";

const faqs = [
  { cat: "Orders", q: "How long until my order ships?", a: "Standard shipping takes 5-7 business days. Expedited (2-3 days) and overnight options are available at checkout." },
  { cat: "Orders", q: "Can I modify or cancel my order?", a: "Orders can be modified or canceled within 2 hours of placement. Contact us immediately at " + siteConfig.email + "." },
  { cat: "Orders", q: "Do you ship internationally?", a: "No. We currently ship only within the United States, including APO/FPO addresses and Hawaii/Alaska." },
  { cat: "Returns", q: "What is your return policy?", a: `We accept returns within ${siteConfig.returnsWindowDays} days of delivery. Items must be unused and in original packaging. See our Returns page for details.` },
  { cat: "Returns", q: "How do I get a return label?", a: "Contact us at " + siteConfig.email + " with your order number. We'll send a return shipping label via email." },
  { cat: "Returns", q: "Can I exchange an item?", a: "Yes. Exchanges are processed as a return + new order. Place a new order for the desired item, then return the original." },
  { cat: "Products", q: "Are the products authentic?", a: "All products are sourced from verified Shopify retailers. We list the vendor on every product page." },
  { cat: "Products", q: "Do you list product specifications?", a: "Yes. Every product page includes materials, compatibility, and technical specifications (size, thickness, weight capacity, etc.)." },
  { cat: "Products", q: "What if a product is out of stock?", a: "Out-of-stock items are marked as Sold Out. You cannot add them to your cart. Sign up for our newsletter for restock alerts." },
  { cat: "Shipping", q: "Do you ship to PO Boxes?", a: "Yes, we ship to PO Boxes via USPS. APO/FPO addresses are also supported." },
  { cat: "Shipping", q: "Is there free shipping?", a: `Free standard shipping is available on orders over $${siteConfig.shipping.freeThreshold}.` },
  { cat: "Shipping", q: "What about Hawaii and Alaska?", a: "Hawaii and Alaska orders may incur additional shipping charges. You'll see the exact cost at checkout." },
  { cat: "Account", q: "Do I need an account to order?", a: "No. Guest checkout is available. You can complete your purchase without creating an account." },
  { cat: "Account", q: "How do I track my order?", a: "Once your order ships, you'll receive a tracking number via email. You can also check your order status in your account." },
  { cat: "Payment", q: "What payment methods do you accept?", a: "Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay." },
  { cat: "Payment", q: "Is my payment information secure?", a: "All payment processing is PCI-DSS compliant. We do not store credit card information on our servers." },
  { cat: "Warranty", q: "Do products come with a warranty?", a: "Warranty coverage varies by product and category. See our Warranty page or the product page for specific warranty terms." },
  { cat: "Compliance", q: "Do you sell my personal information?", a: "No. See our Privacy Policy and the Do Not Sell My Info section for details on your CCPA rights." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  const cats = [...new Set(faqs.map((f) => f.cat))];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl font-bold text-[var(--text)] mb-6">Frequently Asked Questions</h1>
      {cats.map((cat) => (
        <div key={cat} className="mb-8">
          <h2 className="font-display text-lg font-bold text-[var(--accent)] mb-3 uppercase tracking-wider text-sm">{cat}</h2>
          <div className="space-y-2">
            {faqs.map((f, i) => f.cat === cat && (
              <div key={i} className="border border-[var(--border)]" style={{ borderRadius: "var(--radius-sm)" }}>
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left">
                  <span className="text-sm font-medium text-[var(--text)]">{f.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                <div className={`accordion-content ${open === i ? "open" : ""}`}>
                  <p className="px-4 pb-4 text-sm text-[var(--text-secondary)]">{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}