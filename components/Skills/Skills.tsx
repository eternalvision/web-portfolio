import { useTranslation } from "next-i18next/pages";
import { SKILL_CLUSTERS } from "@constants/site";
import { SectionHeading } from "@ui/SectionHeading/SectionHeading";
import { GlassCard } from "@ui/GlassCard/GlassCard";
import { RevealGroup, RevealItem } from "@ui/Reveal/Reveal";

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-right">
    <div className="text-2xl font-semibold tracking-tight text-ink">{value}</div>
    <div className="mono text-[0.62rem] uppercase tracking-wider text-ink-3">{label}</div>
  </div>
);

export const Skills = () => {
  const { t } = useTranslation("common");
  const labels = t("skills.clusterLabels", { returnObjects: true }) as string[];
  const total = SKILL_CLUSTERS.reduce((n, c) => n + c.items.length, 0);

  return (
    <section id="skills" className="section-pad scroll-mt-24">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="04"
            eyebrow={t("skills.eyebrow")}
            title={t("skills.title")}
            titleAccent={t("skills.titleAccent")}
            description={t("skills.description")}
          />
          <div className="flex shrink-0 gap-6">
            <Stat value={String(total)} label={t("skills.technologies")} />
            <span className="h-12 w-px bg-line" />
            <Stat value={String(SKILL_CLUSTERS.length)} label={t("skills.clusters")} />
          </div>
        </div>

        <RevealGroup className="mt-14 gap-4 [column-fill:_balance] sm:columns-2 lg:columns-3">
          {SKILL_CLUSTERS.map((cluster, i) => (
            <RevealItem key={cluster.code} className="mb-4 break-inside-avoid">
              <GlassCard className="p-5">
                <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
                  <h3 className="text-sm font-medium tracking-tight text-ink">{labels[i]}</h3>
                  <span className="mono text-[0.62rem] tracking-wider text-ink-4">
                    {cluster.code}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cluster.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};
Skills.displayName = "Skills";
