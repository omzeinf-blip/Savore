import { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { AwardsTimeline } from "@/components/ui/AwardsTimeline";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description: "The story, philosophy, and head chef behind Savoré.",
};

const pillars = [
  { title: "Seasonality", note: "Every menu is rebuilt around what the market offers that week." },
  { title: "Restraint", note: "Three or four elements per plate, never more than the dish needs." },
  { title: "Craft", note: "Stocks reduced for days, bread proofed overnight, nothing rushed." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Built around a single table"
        description="Savoré opened in 2019 with twenty-eight seats and one idea: fine dining should feel personal."
        image={IMAGES.interior1}
      />

      <section className="section-pad">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <Reveal>
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={IMAGES.interior2}
                alt="Savoré dining room"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow mb-4">The Beginning</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-display-md mb-6">A room built to slow you down</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-muted leading-relaxed mb-5">
                Founder and chef Elias Moreau spent a decade in Lyon and
                Copenhagen before returning to New York with a simple brief:
                build a dining room where the pace of the evening matters as
                much as what&apos;s on the plate.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-muted leading-relaxed mb-5">
                Savoré seats twenty-eight guests a night across two dining
                rooms and a chef&apos;s counter, with every course timed to
                give the table room to breathe between plates.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-muted leading-relaxed">
                Two Michelin stars followed within three years — recognition
                the team treats less as an achievement and more as a standard
                to keep meeting, service after service.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-card">
        <div className="container-luxe">
          <Reveal>
            <p className="eyebrow mb-4">Philosophy</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-display-md max-w-2xl mb-14">
              Three principles behind every course
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-10 border-t border-line pt-10">
            {pillars.map((p, i) => (
              <StaggerItem key={p.title}>
                <span className="text-xs text-gold tracking-[0.2em] uppercase">0{i + 1}</span>
                <h3 className="font-display text-2xl text-cream mt-4 mb-3">{p.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{p.note}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <AwardsTimeline />
    </>
  );
}
