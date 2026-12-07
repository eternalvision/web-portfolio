import { ArrowRight, Download } from 'lucide-react'
import { useTranslation } from 'next-i18next/pages'
import { resumeHref } from '@constants/site'
import { getConfig } from '@lib/config'
import { Magnetic } from '@ui/Magnetic/Magnetic'
import { PhotoCard } from '@components/PhotoCard/PhotoCard'

const Meta = ({ label, value }: { label: string; value: string }) => (
  <div>
    <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-ink-3">{label}</div>
    <div className="mt-1 text-sm text-ink">{value}</div>
  </div>
)

export const Hero = () => {
  const { t, i18n } = useTranslation('common')
  const config = getConfig()
  const lines = t('hero.headline', { returnObjects: true }) as string[]
  const metaTags = t('hero.metaTags', { returnObjects: true }) as string[]

  return (
    <section id="top" className="relative scroll-mt-0 pt-32 sm:pt-36 lg:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, color-mix(in oklab, var(--color-accent) 16%, transparent), transparent)',
        }}
      />

      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div>
            <div
              className="hero-rise flex flex-wrap items-center gap-3"
              style={{ '--d': '0.05s' } as React.CSSProperties}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/[0.03] px-3 py-1.5">
                <span className="live-dot" />
                <span className="mono text-[0.66rem] uppercase tracking-[0.18em] text-ink-2">
                  {t('hero.badge')}
                </span>
              </span>
              <span className="label">{t('hero.eyebrow')}</span>
            </div>

            <h1 className="display mt-7 text-[clamp(2.5rem,6.4vw,5.1rem)]">
              {lines.map((line, i) => {
                const isLast = i === lines.length - 1

                return (
                  <span
                    key={i}
                    className={`hero-line block overflow-hidden ${
                      isLast ? 'pb-[0.38em] -mb-[0.08em]' : 'pb-[0.22em] -mb-[0.22em]'
                    }`}
                  >
                    <span
                      className="block text-gradient"
                      style={{ '--d': `${0.12 + i * 0.09}s` } as React.CSSProperties}
                    >
                      {line}
                      {isLast ? (
                        <>
                          {' '}
                          <span className="font-editorial accent-glow inline-block pb-[0.08em] text-accent">
                            {t('hero.headlineAccent')}
                          </span>
                        </>
                      ) : null}
                    </span>
                  </span>
                )
              })}
            </h1>

            <p
              className="hero-rise mt-7 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg"
              style={{ '--d': '0.42s' } as React.CSSProperties}
            >
              {t('hero.subhead')}
            </p>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-3"
              style={{ '--d': '0.52s' } as React.CSSProperties}
            >
              <Magnetic strength={0.4}>
                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-bg transition-transform active:scale-[0.98]"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ink/60 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  {t('hero.ctaContact')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-xl border border-line-2 bg-ink/[0.03] px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink/[0.07]"
              >
                {t('hero.ctaExperience')}
              </a>
              <a
                href={resumeHref(i18n.language)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 px-1 py-3 text-sm text-ink-2 transition-colors hover:text-ink"
              >
                <Download className="h-4 w-4" />
                {t('hero.ctaResume')}
              </a>
            </div>

            <div
              className="hero-rise mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-8"
              style={{ '--d': '0.62s' } as React.CSSProperties}
            >
              <Meta label={t('hero.basedIn')} value={config.location} />
              <span className="hidden h-8 w-px bg-line sm:block" />
              <div className="flex flex-wrap gap-2">
                {metaTags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            className="hero-rise flex justify-center lg:justify-end"
            style={{ '--d': '0.2s' } as React.CSSProperties}
          >
            <PhotoCard />
          </div>
        </div>
      </div>
    </section>
  )
}
Hero.displayName = 'Hero'
