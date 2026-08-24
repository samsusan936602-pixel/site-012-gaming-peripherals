"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, isLoading, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => { if (user) router.push("/account"); }, [user, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = await login(email, password);
    if (!ok) setError("Invalid email or password.");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-[var(--text)] mb-6">Sign In</h1>
      <form onSubmit={submit} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-brand w-full" required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-brand w-full" required />
        {error && <p className="text-sm text-[var(--danger)]">{error}</p>}
        <button type="submit" disabled={isLoading} className="btn-primary w-full">{isLoading ? "Signing in..." : "Sign In"}</button>
      </form>
      <p className="text-sm text-[var(--text-secondary)] mt-4">Don&apos;t have an account? <Link href="/register" className="text-[var(--accent)] link-underline">Create one</Link></p>
    </div>
  );
}