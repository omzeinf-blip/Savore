import { Reveal } from "@/components/animations/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "text-center" : "text-left"} ${className ?? ""}`}>
      <Reveal>
        <p className="eyebrow mb-4">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="text-display-md text-cream max-w-3xl mx-auto lg:mx-0" style={align === "center" ? { marginInline: "auto" } : undefined}>
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
