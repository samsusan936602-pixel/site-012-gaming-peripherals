"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/auth";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const { register, isLoading, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => { if (user) router.push("/account"); }, [user, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    const ok = await register(form.name, form.email, form.password);
    if (!ok) setError("Registration failed. Please try again.");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-6">Create Account</h1>
      <form onSubmit={submit} className="space-y-4">
        <input type="text" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-brand w-full" required />
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-brand w-full" required />
        <input type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-brand w-full" required />
        <input type="password" placeholder="Confirm password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} className="input-brand w-full" required />
        {error && <p className="text-sm text-[var(--danger)]">{error}</p>}
        <button type="submit" disabled={isLoading} className="btn-primary w-full">{isLoading ? "Creating account..." : "Create Account"}</button>
      </form>
      <p className="text-sm text-[var(--text-secondary)] mt-4">Already have an account? <Link href="/login" className="text-[var(--accent)] link-underline">Sign in</Link></p>
    </div>
  );
}