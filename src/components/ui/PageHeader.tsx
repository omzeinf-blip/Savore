import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
}

export function PageHeader({ eyebrow, title, description, image }: PageHeaderProps) {
  return (
    <section className="relative h-[56vh] min-h-[420px] w-full overflow-hidden flex items-end">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/40 to-ink" />
      <div className="container-luxe relative z-10 pb-16">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="text-display-lg max-w-3xl">{title}</h1>
        </Reveal>
        {description && (
          <Reveal delay={0.2}>
            <p className="text-muted max-w-lg mt-6 leading-relaxed">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
