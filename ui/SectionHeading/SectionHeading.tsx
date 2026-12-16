import type { ReactNode } from "react";
import { cn } from "@utils/cn";
import { Reveal } from "@ui/Reveal/Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  titleAccent?: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading = ({
  index,
  eyebrow,
  title,
  titleAccent,
  description,
  align = "left",
  className,
}: SectionHeadingProps) => (
  <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
    <Reveal>
      <div className={cn("label flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="text-accent/80">{index}</span>
        <span className="h-px w-8 bg-line-2" />
        <span>{eyebrow}</span>
      </div>
    </Reveal>
    <Reveal delay={0.06}>
      <h2 className="display mt-5 text-balance text-4xl text-gradient sm:text-5xl md:text-[3.4rem]">
        {title}
        {titleAccent ? (
          <>
            {" "}
            <span className="font-editorial accent-glow text-accent">{titleAccent}</span>
          </>
        ) : null}
      </h2>
    </Reveal>
    {description ? (
      <Reveal delay={0.12}>
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-ink-2 sm:text-lg",
            align === "center" && "mx-auto",
          )}>
          {description}
        </p>
      </Reveal>
    ) : null}
  </div>
);
SectionHeading.displayName = "SectionHeading";
