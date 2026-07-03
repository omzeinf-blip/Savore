import { Reveal } from "@/components/animations/Reveal";
import { awards } from "@/data/site";

export function AwardsTimeline() {
  return (
    <section className="section-pad">
      <div className="container-luxe">
        <Reveal>
          <p className="eyebrow mb-4">Recognition</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-display-md max-w-2xl mb-14">Awards &amp; recognition</h2>
        </Reveal>

        <div className="border-t border-line">
          {awards.map((award, i) => (
            <Reveal key={award.title} delay={i * 0.06}>
              <div className="grid grid-cols-[auto,1fr] sm:grid-cols-[120px,1fr,auto] items-baseline gap-x-6 gap-y-1 py-6 border-b border-line">
                <span className="font-display text-2xl text-gold">{award.year}</span>
                <span className="text-cream text-base sm:text-lg col-start-2 sm:col-start-2">
                  {award.title}
                </span>
                <span className="text-muted text-sm col-span-2 sm:col-span-1 sm:col-start-3 sm:text-right">
                  {award.issuer}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
