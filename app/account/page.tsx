"use client";
import Link from "next/link";
import { User, ShoppingBag, LogOut } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth";
import { useCartStore } from "@/lib/store/cart";

export default function AccountPage() {
  const { user, logout } = useAuthStore();
  const cartCount = useCartStore((s) => s.count());

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <User className="w-16 h-16 text-[var(--text-muted)] mx-auto mb-4" />
        <h1 className="font-display text-2xl font-bold text-[var(--text)] mb-2">Not Signed In</h1>
        <p className="text-[var(--text-secondary)] mb-6">Sign in to view your account.</p>
        <Link href="/login" className="btn-primary">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-2">Account</h1>
      <p className="text-[var(--text-secondary)] mb-8">Welcome back, {user.name}.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-[var(--border)] p-6" style={{ borderRadius: "var(--radius-lg)" }}>
          <User className="w-8 h-8 text-[var(--accent)] mb-3" />
          <h3 className="font-display text-sm font-bold text-[var(--text)] mb-1">Profile</h3>
          <p className="text-xs text-[var(--text-secondary)]">{user.email}</p>
        </div>
        <div className="border border-[var(--border)] p-6" style={{ borderRadius: "var(--radius-lg)" }}>
          <ShoppingBag className="w-8 h-8 text-[var(--accent)] mb-3" />
          <h3 className="font-display text-sm font-bold text-[var(--text)] mb-1">Cart</h3>
          <p className="text-xs text-[var(--text-secondary)]">{cartCount} item{cartCount !== 1 ? "s" : ""}</p>
          <Link href="/cart" className="text-xs text-[var(--accent)] mt-2 inline-block">View cart →</Link>
        </div>
        <div className="border border-[var(--border)] p-6" style={{ borderRadius: "var(--radius-lg)" }}>
          <LogOut className="w-8 h-8 text-[var(--accent)] mb-3" />
          <h3 className="font-display text-sm font-bold text-[var(--text)] mb-1">Sign Out</h3>
          <button onClick={logout} className="text-xs text-[var(--accent)] mt-2">Log out →</button>
        </div>
      </div>
    </div>
  );
}