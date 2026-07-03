"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="py-12"
      >
        <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center mb-6">
          <Check className="text-gold" size={22} />
        </div>
        <h3 className="font-display text-2xl mb-3">Message sent</h3>
        <p className="text-muted leading-relaxed">
          Thank you for reaching out. Our team replies within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="c-name" className="eyebrow block mb-3">Name</label>
        <input
          id="c-name"
          required
          placeholder="Your name"
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream placeholder:text-muted/50 focus:border-gold outline-none transition-colors"
        />
      </div>
      <div>
        <label htmlFor="c-email" className="eyebrow block mb-3">Email</label>
        <input
          id="c-email"
          type="email"
          required
          placeholder="you@email.com"
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream placeholder:text-muted/50 focus:border-gold outline-none transition-colors"
        />
      </div>
      <div>
        <label htmlFor="c-message" className="eyebrow block mb-3">Message</label>
        <textarea
          id="c-message"
          required
          rows={5}
          placeholder="How can we help?"
          className="w-full bg-transparent border-b border-cream/25 py-3 text-cream placeholder:text-muted/50 focus:border-gold outline-none transition-colors resize-none"
        />
      </div>
      <button type="submit" className="btn-gold w-full sm:w-auto">
        Send Message
      </button>
    </form>
  );
}
