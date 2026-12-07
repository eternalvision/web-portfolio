import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useTranslation } from 'next-i18next/pages'
import { ROLES, type RoleMeta } from '@constants/site'
import { SectionHeading } from '@ui/SectionHeading/SectionHeading'
import { Reveal } from '@ui/Reveal/Reveal'
import { cn } from '@utils/cn'

interface RoleCopy {
  title: string
  summary: string[]
}

const ToggleButton = ({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      'relative rounded-lg px-3.5 py-1.5 text-sm transition-colors',
      active ? 'text-bg' : 'text-ink-3 hover:text-ink',
    )}
  >
    {active && (
      <motion.span
        layoutId="exp-toggle"
        className="absolute inset-0 -z-10 rounded-lg bg-ink"
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      />
    )}
    {children}
  </button>
)

const TimelineRow = ({
  role,
  copy,
  flagshipLabel,
}: {
  role: RoleMeta
  copy: RoleCopy
  flagshipLabel: string
}) => {
  const isFlagship = role.tier === 'flagship'
  const isFeatured = role.tier === 'featured'
  return (
    <div className="group relative pl-10" data-year={role.start.slice(-4)}>
      <span className="absolute left-0 top-6 grid h-[19px] w-[19px] place-items-center">
        {isFlagship && (
          <span className="absolute h-[11px] w-[11px] animate-ping rounded-full bg-accent/50" />
        )}
        <span
          className={cn(
            'relative h-[11px] w-[11px] rounded-full border transition-all duration-300',
            isFlagship
              ? 'border-accent bg-accent shadow-[0_0_14px_2px_color-mix(in_oklab,var(--color-accent)_70%,transparent)]'
              : isFeatured
                ? 'border-accent/70 bg-bg'
                : 'border-line-2 bg-bg group-hover:border-ink-3',
          )}
        />
      </span>
      <div
        className={cn(
          'glass rounded-2xl p-6 transition-all duration-300 sm:p-7',
          isFlagship && 'border-accent/25',
          role.tier === 'standard' && 'bg-ink/[0.02]',
        )}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-lg font-medium tracking-tight text-ink">{role.company}</h3>
              {isFlagship && (
                <span className="mono rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[0.6rem] uppercase tracking-wider text-accent">
                  {flagshipLabel}
                </span>
              )}
            </div>
            <div className="mt-1 text-[0.95rem] text-ink-2">{copy?.title}</div>
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <span className="mono text-xs text-ink-3">
              {role.start} — {role.end}
            </span>
            <span className="mono inline-flex items-center gap-1 text-[0.7rem] text-ink-4">
              <MapPin className="h-3 w-3" />
              {role.location}
            </span>
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {copy?.summary.map((line, idx) => (
            <li key={idx} className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
              {line}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {role.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export const Experience = () => {
  const { t } = useTranslation('common')
  const [showAll, setShowAll] = useState(false)
  const railRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: railRef, offset: ['start 65%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  const copies = t('experience.roles', { returnObjects: true }) as RoleCopy[]
  const indexed = ROLES.flatMap((role, i) => {
    const copy = copies[i]
    return copy ? [{ role, copy }] : []
  })
  const visible = showAll ? indexed : indexed.filter((r) => r.role.tier !== 'standard')
  const [year, setYear] = useState(indexed[0]?.role.start.slice(-4) ?? '')

  // The year column follows the role that sits in the upper part of the viewport.
  useEffect(() => {
    const rows = railRef.current?.querySelectorAll<HTMLElement>('[data-year]')
    if (!rows?.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const value = (entry.target as HTMLElement).dataset.year
          if (entry.isIntersecting && value) setYear(value)
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    rows.forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [showAll])
  const hiddenCount = ROLES.length - ROLES.filter((r) => r.tier !== 'standard').length

  return (
    <section id="experience" className="section-pad scroll-mt-24">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="02"
            eyebrow={t('experience.eyebrow')}
            title={t('experience.title')}
            titleAccent={t('experience.titleAccent')}
            description={t('experience.description')}
          />
          <div className="inline-flex shrink-0 rounded-xl border border-line bg-ink/[0.03] p-1">
            <ToggleButton active={!showAll} onClick={() => setShowAll(false)}>
              {t('experience.highlights')}
            </ToggleButton>
            <ToggleButton active={showAll} onClick={() => setShowAll(true)}>
              {t('experience.fullHistory')}
            </ToggleButton>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[12rem_1fr]">
          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-32">
              <div className="label">{t('experience.eyebrow')}</div>
              <div className="relative mt-3 h-[5rem] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={year}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 top-0 font-editorial text-[4.25rem] leading-none text-accent"
                  >
                    {year}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div ref={railRef} className="relative">
            <div className="rail absolute bottom-2 left-[9px] top-2 w-px" />
            <motion.div
              style={{ scaleY: fill }}
              className="absolute bottom-2 left-[9px] top-2 w-px origin-top"
            >
              <div className="h-full w-full bg-gradient-to-b from-accent via-accent/70 to-transparent" />
            </motion.div>

            <div className="space-y-3">
              {visible.map(({ role, copy }) => (
                <Reveal key={`${role.company}-${role.start}`} y={16}>
                  <TimelineRow role={role} copy={copy} flagshipLabel={t('experience.flagship')} />
                </Reveal>
              ))}
            </div>

            {!showAll && hiddenCount > 0 && (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="group mt-4 flex items-center gap-3 pl-10 text-sm text-ink-3 transition-colors hover:text-ink"
              >
                <span className="mono">+ {t('experience.earlier', { count: hiddenCount })}</span>
                <span className="h-px w-10 bg-line transition-all group-hover:w-16 group-hover:bg-line-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
Experience.displayName = 'Experience'
