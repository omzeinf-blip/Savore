import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { IMAGES } from "@/lib/images";

export function ChefSignature() {
  return (
    <section className="section-pad">
      <div className="container-luxe grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        <div className="lg:col-span-5 lg:col-start-1 order-2 lg:order-1">
          <Reveal>
            <p className="eyebrow mb-5">The Chef</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-display-md mb-6">
              Elias Moreau
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-muted leading-relaxed mb-5">
              Trained in Lyon and shaped by a decade across Copenhagen&apos;s
              new-Nordic kitchens, Chef Moreau treats each plate as a short
              story — precise, seasonal, and never over-explained.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-muted leading-relaxed mb-8">
              At Savoré, that philosophy becomes a nine-course tasting menu
              rewritten every six weeks around what the market gives him.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex items-center gap-6">
              <div className="w-12 h-px bg-gold" />
              <span className="text-sm text-cream/80 italic font-display">
                &ldquo;Cook less. Season more. Listen to the ingredient.&rdquo;
              </span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2 relative">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto lg:mr-0">
              <Image
                src={IMAGES.chef}
                alt="Chef Elias Moreau plating a dish"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
              <div className="absolute -bottom-6 -left-6 hidden sm:block bg-gold text-ink px-6 py-4 max-w-[220px]">
                <p className="text-3xl font-display leading-none">14</p>
                <p className="text-[10px] tracking-[0.2em] uppercase mt-1">
                  Years of Craft
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
