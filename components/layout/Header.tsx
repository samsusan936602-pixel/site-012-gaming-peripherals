"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, User, Search } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useAuthStore } from "@/lib/store/auth";
import { navLinks } from "@/config/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const count = useCartStore((s) => s.count());
  const openCart = useCartStore((s) => s.open);
  const user = useAuthStore((s) => s.user);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-dark border-b border-[var(--border)]">
      <div className="forge-strip" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-xl font-bold text-[var(--accent)]" style={{ textShadow: "0 0 12px var(--accent-glow)" }}>GAME</span>
            <span className="font-display text-xl font-bold text-[var(--text)]">FORGE</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-300 link-underline">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search products" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href={user ? "/account" : "/login"} aria-label={user ? "Account" : "Login"} className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <button onClick={openCart} aria-label={`Open cart (${count} items)`} className="relative text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {count > 0 && <span className="absolute -top-2 -right-2 bg-[var(--accent)] text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{count}</span>}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-[var(--text)]" aria-label="Menu">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }} className="overflow-hidden border-t border-[var(--border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <form onSubmit={handleSearch} className="flex gap-2">
                <input type="text" placeholder="Search for gear..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-brand flex-1" autoFocus />
                <button type="submit" className="btn-primary px-6 flex items-center gap-2"><Search className="w-4 h-4" /> Search</button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }} className="lg:hidden overflow-hidden border-t border-[var(--border)]">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] py-2">
                  {link.label}
                </Link>
              ))}
              <Link href={user ? "/account" : "/login"} onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] py-2">
                {user ? "Account" : "Sign In"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}