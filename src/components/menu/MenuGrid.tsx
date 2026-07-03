"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { menu, categories } from "@/data/menu";

export function MenuGrid() {
  const [active, setActive] = useState<string>("All");

  const filtered = active === "All" ? menu : menu.filter((d) => d.category === active);

  return (
    <div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6 lg:mx-0 lg:px-0">
        {["All", ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`shrink-0 px-5 py-2.5 text-xs tracking-[0.15em] uppercase border transition-colors duration-300 ${
              active === cat
                ? "border-gold text-gold"
                : "border-cream/20 text-muted hover:border-cream/40 hover:text-cream"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((dish) => (
            <motion.div
              key={dish.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group bg-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                {dish.signature && (
                  <span className="absolute top-4 left-4 bg-gold text-ink text-[10px] tracking-[0.15em] uppercase px-3 py-1.5">
                    Signature
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg text-cream leading-snug">{dish.name}</h3>
                  <span className="text-gold font-display text-lg shrink-0">${dish.price}</span>
                </div>
                <p className="text-muted text-sm mt-3 leading-relaxed">{dish.description}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
