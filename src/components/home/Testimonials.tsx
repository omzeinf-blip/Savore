"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/site";
import { Reveal } from "@/components/animations/Reveal";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-pad bg-card">
      <div className="container-luxe max-w-4xl mx-auto text-center">
        <Reveal>
          <Quote className="mx-auto text-gold mb-8" size={32} strokeWidth={1} />
        </Reveal>

        <div className="min-h-[180px] sm:min-h-[140px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display text-xl sm:text-2xl md:text-3xl text-cream leading-snug">
                &ldquo;{active.quote}&rdquo;
              </p>
              <p className="text-gold text-sm tracking-[0.15em] uppercase mt-8">
                {active.author}
              </p>
              <p className="text-muted text-xs mt-1">{active.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            aria-label="Previous testimonial"
            onClick={prev}
            className="w-10 h-10 flex items-center justify-center border border-cream/20 hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === index ? "bg-gold" : "bg-cream/25"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={next}
            className="w-10 h-10 flex items-center justify-center border border-cream/20 hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
