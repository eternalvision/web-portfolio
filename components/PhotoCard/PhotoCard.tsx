import Image from 'next/image'
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'next-i18next/pages'
import { getConfig } from '@lib/config'

const Corner = ({ className }: { className?: string }) => (
  <span
    className={`absolute h-5 w-5 border-l border-t border-ink/30 ${className}`}
    aria-hidden="true"
  />
)

export const PhotoCard = () => {
  const { t } = useTranslation('common')
  const config = getConfig()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [6, -6]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 150, damping: 18 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div className="relative w-full max-w-[26rem]">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
        className="[transform-style:preserve-3d]"
      >
        <div className="shimmer-ring glass overflow-hidden rounded-[26px] p-2.5">
          <div className="relative overflow-hidden rounded-[18px]">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="/alexander-photo.jpg"
                alt={`${config.name} — ${config.role}`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 420px"
                className="portrait-cold object-cover"
              />
              <div className="portrait-veil rounded-[18px]" />
              <Corner className="left-3 top-3 rotate-0" />
              <Corner className="right-3 top-3 rotate-90" />
              <Corner className="bottom-3 right-3 rotate-180" />
              <Corner className="bottom-3 left-3 -rotate-90" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="label text-ink-3">
                      {'// '}
                      {t('hero.operator')}
                    </div>
                    <div className="mt-1 text-lg font-medium tracking-tight text-ink">
                      {config.name}
                    </div>
                    <div className="mono mt-0.5 text-[0.7rem] text-ink-3">{config.geo}</div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-line bg-bg/40 px-2.5 py-1 backdrop-blur">
                    <span className="live-dot" />
                    <span className="mono text-[0.62rem] uppercase tracking-wider text-ink-2">
                      {t('hero.available')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="glass-2 absolute -right-4 -top-4 z-10 hidden -rotate-3 px-4 py-2.5 sm:block">
        <div className="mono text-[0.62rem] uppercase tracking-wider text-ink-3">
          {t('hero.focusLabel')}
        </div>
        <div className="text-sm font-medium text-ink">{t('hero.focusValue')}</div>
      </div>
    </div>
  )
}
PhotoCard.displayName = 'PhotoCard'
