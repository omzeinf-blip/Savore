import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

export function ReservationCTA() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-luxe text-center relative z-10">
        <Reveal>
          <p className="eyebrow mb-6">Reservations</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-display-lg max-w-3xl mx-auto">
            Your table is <span className="text-gold">waiting</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-muted max-w-md mx-auto mt-6 leading-relaxed">
            Seatings are limited to preserve the pace of the evening. Book
            ahead to secure your date.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Link href="/reservations" className="btn-gold mt-10 inline-flex">
            Reserve a Table
          </Link>
        </Reveal>
      </div>
      <div
        aria-hidden
        className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-gold/5 blur-3xl pointer-events-none"
      />
    </section>
  );
}
