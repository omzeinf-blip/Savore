import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const seasons = [
  { label: "Spring", note: "Asparagus, morel, new-season lamb" },
  { label: "Summer", note: "Heirloom tomato, stone fruit, langoustine" },
  { label: "Autumn", note: "Black truffle, squash, dry-aged wagyu" },
  { label: "Winter", note: "Root vegetable, venison, citrus" },
];

export function SeasonalPreview() {
  return (
    <section className="section-pad">
      <div className="container-luxe">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <h2 className="text-display-md max-w-xl">
              A menu that turns with the seasons
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm text-gold tracking-wide hover:gap-3 transition-all duration-300 shrink-0"
            >
              Explore the full menu <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line">
          {seasons.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="py-8 pr-6 border-b border-line lg:border-r lg:last:border-r-0">
                <span className="text-xs text-muted/70 tracking-[0.2em] uppercase">
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl text-cream mt-4 mb-3">{s.label}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
