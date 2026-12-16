import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@utils/cn";

const useReveal = <T extends HTMLElement>(once = true) => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            if (once) io.unobserve(e.target);
          } else if (!once) {
            e.target.classList.remove("in");
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return ref;
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

export const Reveal = ({ children, className, delay = 0, y = 20, once = true }: RevealProps) => {
  const ref = useReveal<HTMLDivElement>(once);
  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px` } as React.CSSProperties}>
      {children}
    </div>
  );
};
Reveal.displayName = "Reveal";

export const RevealGroup = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const ref = useReveal<HTMLDivElement>(true);
  return (
    <div ref={ref} className={cn("reveal-group", className)}>
      {children}
    </div>
  );
};
RevealGroup.displayName = "RevealGroup";

export const RevealItem = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => <div className={cn("reveal-item", className)}>{children}</div>;
RevealItem.displayName = "RevealItem";
