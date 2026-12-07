import { Boxes, FileSpreadsheet, GitBranch, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useTranslation } from 'next-i18next/pages'
import { CASE_STUDIES } from '@constants/site'
import { SectionHeading } from '@ui/SectionHeading/SectionHeading'
import { Reveal } from '@ui/Reveal/Reveal'

const icons: Record<string, LucideIcon> = { Boxes, FileSpreadsheet, GitBranch }

interface CaseCopy {
  kicker: string
  title: string
  lede: string
  body: string
  did: string[]
}

const Panel = ({
  stack,
  icon,
  copy,
  index,
  whatItTook,
}: {
  stack: readonly string[]
  icon: string
  copy: CaseCopy
  index: string
  whatItTook: string
}) => {
  const Icon = icons[icon] ?? GitBranch
  return (
    <article className="glass group relative overflow-hidden rounded-[24px] p-7 sm:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--color-accent) 22%, transparent), transparent 70%)',
        }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-2 select-none font-editorial text-[7rem] leading-none text-ink/[0.03] sm:text-[9rem]"
      >
        {index}
      </span>

      <div className="relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-ink/[0.03] text-accent">
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <span className="mono rounded-full border border-line px-2.5 py-1 text-[0.66rem] uppercase tracking-wider text-ink-2">
              {copy?.kicker}
            </span>
          </div>
          <h3 className="mt-6 text-2xl font-medium leading-tight tracking-tight text-ink sm:text-[1.7rem]">
            {copy?.title}
          </h3>
          <p className="mt-4 font-editorial text-lg text-accent/90">{copy?.lede}</p>
          <div className="mt-7 flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:border-l lg:border-line lg:pl-12">
          <p className="text-[0.98rem] leading-relaxed text-ink-2">{copy?.body}</p>
          <div className="mt-7">
            <div className="label mb-4">{whatItTook}</div>
            <ul className="space-y-3">
              {copy?.did.map((d, idx) => (
                <li key={idx}>
                  <Reveal
                    delay={0.12 + idx * 0.12}
                    y={12}
                    className="flex items-start gap-3 text-[0.95rem] text-ink"
                  >
                    <span className="mono mt-0.5 text-xs text-accent/80">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-ink-2">{d}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}

// The stack needs cards shorter than the viewport, which only holds from the lg breakpoint.
const useIsLarge = () => {
  const [large, setLarge] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const update = () => setLarge(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return large
}

// Each card sticks under the nav and the next one slides over it; the cards below shrink a little,
// so the three studies read as a stack of pages.
const StackedCard = ({
  progress,
  index,
  total,
  children,
}: {
  progress: MotionValue<number>
  index: number
  total: number
  children: React.ReactNode
}) => {
  const reduce = useReducedMotion()
  const isLarge = useIsLarge()
  const start = index / total
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.04])
  return (
    <div className="lg:sticky" style={{ top: `${6 + index * 1.25}rem` }}>
      <motion.div
        className="rounded-[24px] bg-bg"
        style={reduce || !isLarge ? undefined : { scale, transformOrigin: 'top center' }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export const CaseStudies = () => {
  const { t } = useTranslation('common')
  const items = t('caseStudies.items', { returnObjects: true }) as CaseCopy[]
  const stackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] })

  return (
    <section id="case-studies" className="section-pad scroll-mt-24">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow={t('caseStudies.eyebrow')}
          title={t('caseStudies.title')}
          titleAccent={t('caseStudies.titleAccent')}
          description={t('caseStudies.description')}
        />
        <div ref={stackRef} className="mt-10 space-y-6">
          {CASE_STUDIES.map((cs, i) =>
            items[i] ? (
              <StackedCard
                key={cs.icon}
                progress={scrollYProgress}
                index={i}
                total={CASE_STUDIES.length}
              >
                <Panel
                  stack={cs.stack}
                  icon={cs.icon}
                  copy={items[i]}
                  index={String(i + 1).padStart(2, '0')}
                  whatItTook={t('caseStudies.whatItTook')}
                />
              </StackedCard>
            ) : null,
          )}
        </div>
      </div>
    </section>
  )
}
CaseStudies.displayName = 'CaseStudies'
