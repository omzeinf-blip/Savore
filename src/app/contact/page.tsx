import { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { IMAGES } from "@/lib/images";
import { restaurantInfo } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Savoré — phone, email, address, and opening hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We'd love to hear from you"
        image={IMAGES.gallery3}
      />

      <section className="section-pad">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <Reveal>
              <h2 className="text-display-md mb-8">Send a message</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="relative aspect-[4/3] w-full mb-8">
                <Image
                  src={IMAGES.contactMap}
                  alt="Map to Savoré location"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.1}>
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold shrink-0 mt-1" size={18} />
                  <span className="text-muted">{restaurantInfo.address}</span>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex items-start gap-4">
                  <Phone className="text-gold shrink-0 mt-1" size={18} />
                  <span className="text-muted">{restaurantInfo.phone}</span>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="flex items-start gap-4">
                  <Mail className="text-gold shrink-0 mt-1" size={18} />
                  <span className="text-muted">{restaurantInfo.email}</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="border-t border-line mt-10 pt-8">
                <h3 className="font-display text-xl mb-5">Hours</h3>
                <ul className="space-y-3">
                  {restaurantInfo.hours.map((h) => (
                    <li key={h.day} className="flex justify-between text-sm gap-4">
                      <span className="text-muted">{h.day}</span>
                      <span className="text-cream text-right">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
