"use client";
import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { siteConfig, categories } from "@/config/site";
import { PaymentIcons } from "@/components/ui/PaymentIcons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSent(true); setEmail(""); setTimeout(() => setSent(false), 3000); }
  };

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border)] mt-auto">
      <div className="forge-strip" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--accent)] mb-4">GAMEFORGE</h3>
            <p className="text-sm text-[var(--text-secondary)] mb-4">{siteConfig.description}</p>
            <div className="space-y-2 text-sm text-[var(--text-muted)]">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> {siteConfig.phone}</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> {siteConfig.email}</p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[var(--text)] mb-4 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2">
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/shop?cat=${c.slug}`} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">{c.name}</Link></li>
              ))}
              <li><Link href="/shop" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[var(--text)] mb-4 uppercase tracking-wider">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Returns</Link></li>
              <li><Link href="/warranty" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Warranty</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[var(--text)] mb-4 uppercase tracking-wider">Join the Forge</h4>
            <p className="text-sm text-[var(--text-secondary)] mb-3">Gear drops, restock alerts, and pro tips.</p>
            <form onSubmit={subscribe} className="flex gap-2">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="input-brand flex-1 text-sm" required />
              <button type="submit" className="btn-primary px-4 py-2 text-sm"><Send className="w-4 h-4" /></button>
            </form>
            {sent && <p className="text-xs text-[var(--accent)] mt-2">Subscribed! Check your inbox.</p>}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--border)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4 text-xs text-[var(--text-muted)]">
              <Link href="/privacy" className="hover:text-[var(--accent)]">Privacy</Link>
              <Link href="/terms" className="hover:text-[var(--accent)]">Terms</Link>
              <Link href="/refund" className="hover:text-[var(--accent)]">Refund</Link>
              <Link href="/cookie-policy" className="hover:text-[var(--accent)]">Cookie Policy</Link>
              <Link href="/accessibility" className="hover:text-[var(--accent)]">Accessibility</Link>
              <Link href="/prop65" className="hover:text-[var(--accent)]">Prop 65</Link>
              <Link href="/privacy#ccpa" className="hover:text-[var(--accent)]">Do Not Sell My Info</Link>
            </div>
            <PaymentIcons />
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)]">© 2026 {siteConfig.legal.companyName}. All rights reserved. {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}.</p>
        </div>
      </div>
    </footer>
  );
}