import { useRef, type ReactNode, type MouseEvent } from "react";
import { cn } from "@utils/cn";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  spotlight?: boolean;
}

export const GlassCard = ({ children, className, spotlight = false }: GlassCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!spotlight) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn("glass", spotlight && "spotlight", className)}>
      {children}
    </div>
  );
};
GlassCard.displayName = "GlassCard";
