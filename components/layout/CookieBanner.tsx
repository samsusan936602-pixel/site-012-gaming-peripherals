"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const consent = localStorage.getItem("gameforge-cookie-consent");
    if (!consent) setShow(true);
  }, []);
  const dismiss = () => { localStorage.setItem("gameforge-cookie-consent", "necessary-only"); setShow(false); };
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[90] glass-dark border-t border-[var(--border)] px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
            <p className="text-sm text-[var(--text-secondary)] flex-1 min-w-[280px]">
              We use necessary cookies to keep your cart and browsing session working. No tracking or analytics cookies are used at this time. See our <a href="/cookie-policy" className="text-[var(--accent)] link-underline">Cookie Policy</a>.
            </p>
            <button onClick={dismiss} className="btn-primary text-sm flex items-center gap-2">
              Got it <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}