import { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual look inside Savoré — the dining room, the kitchen, and the plates in between.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments from the dining room"
        image={IMAGES.gallery1}
      />
      <section className="section-pad">
        <div className="container-luxe">
          <MasonryGallery />
        </div>
      </section>
    </>
  );
}
