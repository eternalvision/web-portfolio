import { GraduationCap, Languages as LangIcon, BadgeCheck } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { EDUCATION, CERTIFICATIONS, LANGUAGE_FRACTIONS, PRINCIPLES_CODES } from "@constants/site";
import { SectionHeading } from "@ui/SectionHeading/SectionHeading";
import { Reveal } from "@ui/Reveal/Reveal";
import { GlassCard } from "@ui/GlassCard/GlassCard";

const Header = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
  <div className="flex items-center gap-2.5 text-ink-2">
    <span className="text-accent">{icon}</span>
    <span className="label !tracking-[0.18em] text-ink-2">{title}</span>
  </div>
);

export const Approach = () => {
  const { t } = useTranslation("common");
  const paragraphs = t("approach.paragraphs", { returnObjects: true }) as string[];
  const principles = t("approach.principles", { returnObjects: true }) as {
    title: string;
    body: string;
  }[];
  const eduItems = t("approach.educationItems", { returnObjects: true }) as {
    degree: string;
    field: string;
  }[];
  const certItems = t("approach.certItems", { returnObjects: true }) as { title: string }[];
  const langNames = t("approach.languageNames", { returnObjects: true }) as string[];
  const langLevels = t("approach.languageLevels", { returnObjects: true }) as string[];
  const cred = t("approach.credentials", { returnObjects: true }) as {
    education: string;
    languages: string;
    certifications: string;
  };

  return (
    <section id="approach" className="section-pad scroll-mt-24">
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow={t("approach.eyebrow")}
          title={t("approach.title")}
          titleAccent={t("approach.titleAccent")}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-6">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-ink-2">
                  {p}
                </p>
              ))}
              <blockquote className="mt-8 border-l-2 border-accent/40 pl-5">
                <p className="font-editorial text-xl leading-snug text-ink">
                  &ldquo;{t("approach.quote")}&rdquo;
                </p>
              </blockquote>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <GlassCard className="divide-y divide-line p-2" spotlight={false}>
              {principles.map((p, i) => (
                <div
                  key={i}
                  className="group flex gap-5 rounded-xl p-5 transition-colors hover:bg-ink/[0.03]">
                  <span className="mono pt-0.5 text-xs text-accent/70">{PRINCIPLES_CODES[i]}</span>
                  <div>
                    <h3 className="text-base font-medium text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-2">{p.body}</p>
                  </div>
                </div>
              ))}
            </GlassCard>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-16">
            <div className="divider mb-10" />
            <div className="grid gap-4 md:grid-cols-3">
              <GlassCard className="p-6">
                <Header icon={<GraduationCap className="h-4.5 w-4.5" />} title={cred.education} />
                <ul className="mt-5 space-y-5">
                  {EDUCATION.map((e, i) => (
                    <li key={i}>
                      <div className="text-sm font-medium text-ink">{e.school}</div>
                      <div className="mt-0.5 text-[0.88rem] text-ink-2">{eduItems[i]?.degree}</div>
                      <div className="mono mt-1 text-[0.7rem] text-ink-4">
                        {e.start} — {e.end}
                      </div>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard className="p-6">
                <Header icon={<LangIcon className="h-4.5 w-4.5" />} title={cred.languages} />
                <ul className="mt-5 space-y-4">
                  {langNames.map((name, i) => (
                    <li key={i}>
                      <div className="flex items-baseline justify-between">
                        <span className="text-sm text-ink">{name}</span>
                        <span className="mono text-[0.66rem] text-ink-3">{langLevels[i]}</span>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-ink/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent/80 to-accent/40"
                          style={{ width: `${(LANGUAGE_FRACTIONS[i] ?? 0.5) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard className="p-6">
                <Header icon={<BadgeCheck className="h-4.5 w-4.5" />} title={cred.certifications} />
                <ul className="mt-5 space-y-4">
                  {CERTIFICATIONS.map((c, i) => (
                    <li key={i}>
                      <div className="text-sm font-medium text-ink">{certItems[i]?.title}</div>
                      <div className="mt-0.5 text-[0.85rem] text-ink-2">{c.issuer}</div>
                      {c.detail ? (
                        <div className="mono mt-1 text-[0.68rem] text-ink-4">
                          {c.detail}
                          {c.date ? ` · ${c.date}` : ""}
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
Approach.displayName = "Approach";
