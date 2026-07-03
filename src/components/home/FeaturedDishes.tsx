"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { menu } from "@/data/menu";

const featured = menu.filter((d) => d.signature).concat(menu.filter((d) => !d.signature)).slice(0, 3);

export function FeaturedDishes() {
  return (
    <section className="section-pad bg-card">
      <div className="container-luxe">
        <SectionHeading eyebrow="Signature Plates" title="Dishes worth crossing the city for" />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {featured.map((dish) => (
            <StaggerItem key={dish.id}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-5">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl text-cream">{dish.name}</h3>
                    <p className="text-muted text-sm mt-2 leading-relaxed">{dish.description}</p>
                  </div>
                  <span className="text-gold font-display text-lg shrink-0">${dish.price}</span>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
