import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { IMAGES } from "@/lib/images";

export function DiningExperience() {
  return (
    <section className="section-pad bg-card">
      <div className="container-luxe">
        <Reveal>
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
            <Image
              src={IMAGES.table}
              alt="Intimate table setting at Savoré"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-ink/30" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {[
            { title: "Nine Courses", note: "A full tasting journey, paced across three hours" },
            { title: "Open Kitchen", note: "Watch every plate composed from the chef's counter" },
            { title: "Reserve Cellar", note: "Over 400 labels curated by our head sommelier" },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div>
                <h3 className="font-display text-xl text-gold mb-3">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
