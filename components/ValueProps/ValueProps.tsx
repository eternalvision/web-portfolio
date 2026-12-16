import { Layers, Wallet, ServerCog, Users, type LucideIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { VALUE_PROPS } from "@constants/site";
import { SectionHeading } from "@ui/SectionHeading/SectionHeading";
import { GlassCard } from "@ui/GlassCard/GlassCard";
import { RevealGroup, RevealItem } from "@ui/Reveal/Reveal";

const icons: Record<string, LucideIcon> = { Layers, Wallet, ServerCog, Users };

export const ValueProps = () => {
  const { t } = useTranslation("common");
  const items = t("work.items", { returnObjects: true }) as { title: string; body: string }[];

  return (
    <section id="work" className="section-pad scroll-mt-24">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow={t("work.eyebrow")}
          title={t("work.title")}
          titleAccent={t("work.titleAccent")}
          description={t("work.description")}
        />

        <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2">
          {VALUE_PROPS.map((vp, i) => {
            const Icon = icons[vp.icon] ?? Layers;
            const copy = items[i];
            return (
              <RevealItem key={vp.icon}>
                <GlassCard className="group h-full p-7 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-ink/[0.03] text-accent transition-colors group-hover:border-accent/40">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span className="mono text-xs text-ink-4">
                      {String(i + 1).padStart(2, "0")} / 04
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-medium tracking-tight text-ink">
                    {copy?.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{copy?.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {vp.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
};
ValueProps.displayName = "ValueProps";
