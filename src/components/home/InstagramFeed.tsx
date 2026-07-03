import Image from "next/image";
import { Instagram } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { galleryImages } from "@/data/site";

export function InstagramFeed() {
  const shots = galleryImages.slice(0, 6);

  return (
    <section className="section-pad">
      <div className="container-luxe">
        <div className="flex items-center justify-between mb-10">
          <Reveal>
            <h2 className="text-display-md">@savore.nyc</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all"
            >
              <Instagram size={16} /> Follow
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
          {shots.map((img, i) => (
            <Reveal key={img.id} delay={i * 0.05}>
              <div className="relative aspect-square overflow-hidden group">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
