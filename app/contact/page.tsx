"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useToast } from "@/components/ui/Toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { toast } = useToast();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast("Message sent. We'll respond within 24 hours.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl font-bold text-[var(--text)] mb-6">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--text)] mb-4">Get in Touch</h2>
          <div className="space-y-3">
            <p className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><MapPin className="w-4 h-4 text-[var(--accent)]" /> {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
            <p className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Phone className="w-4 h-4 text-[var(--accent)]" /> {siteConfig.phone}</p>
            <p className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"><Mail className="w-4 h-4 text-[var(--accent)]" /> {siteConfig.email}</p>
          </div>
          <p className="text-sm text-[var(--text-muted)] mt-4">Response time: within 24 hours, Monday through Friday.</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-brand w-full" required />
          <input type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-brand w-full" required />
          <textarea placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-brand w-full min-h-[120px]" required />
          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">Send Message <Send className="w-4 h-4" /></button>
        </form>
      </div>
    </div>
  );
}