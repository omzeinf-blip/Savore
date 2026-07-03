import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { navLinks, restaurantInfo } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-card border-t border-line">
      <div className="container-luxe section-pad">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2">
            <p className="font-display text-3xl tracking-[0.1em] text-cream mb-4">SAVORÉ</p>
            <p className="text-muted text-sm max-w-xs leading-relaxed">
              {restaurantInfo.tagline}
            </p>
            <div className="flex gap-4 mt-8">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-10 h-10 flex items-center justify-center border border-cream/20 text-cream/80 hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Visit</p>
            <ul className="space-y-3 text-sm text-muted">
              <li>{restaurantInfo.address}</li>
              <li>{restaurantInfo.phone}</li>
              <li>{restaurantInfo.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/70 tracking-wide">
            © {new Date().getFullYear()} Savoré. All rights reserved.
          </p>
          <p className="text-xs text-muted/70 tracking-wide">Designed for those who dine deliberately.</p>
        </div>
      </div>
    </footer>
  );
}
