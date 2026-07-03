import { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MenuGrid } from "@/components/menu/MenuGrid";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore Savoré's seasonal tasting menu, from amuse-bouche to reserve wine pairings.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Menu"
        title="A menu written each season"
        description="Nine courses, one philosophy: let the ingredient lead."
        image={IMAGES.dish2}
      />
      <section className="section-pad">
        <div className="container-luxe">
          <MenuGrid />
        </div>
      </section>
    </>
  );
}
