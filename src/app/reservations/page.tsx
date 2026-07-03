import { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReservationForm } from "@/components/reservations/ReservationForm";
import { Reveal } from "@/components/animations/Reveal";
import { IMAGES } from "@/lib/images";
import { restaurantInfo } from "@/data/site";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve your table at Savoré. Seatings available Tuesday through Sunday.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title="Reserve your evening"
        description="Seatings are limited to twenty-eight guests a night."
        image={IMAGES.interior2}
      />

      <section className="section-pad">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-3 gap-14">
          <div className="lg:col-span-2">
            <ReservationForm />
          </div>

          <div className="lg:col-span-1">
            <Reveal>
              <div className="bg-card p-8 lg:sticky lg:top-32">
                <h3 className="font-display text-xl mb-6">Hours</h3>
                <ul className="space-y-3 mb-8">
                  {restaurantInfo.hours.map((h) => (
                    <li key={h.day} className="flex justify-between text-sm gap-4">
                      <span className="text-muted">{h.day}</span>
                      <span className="text-cream text-right">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line pt-6">
                  <p className="text-sm text-muted leading-relaxed">
                    Parties of eight or more, please call directly at{" "}
                    <span className="text-gold">{restaurantInfo.phone}</span>.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
