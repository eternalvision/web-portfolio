import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'next-i18next/pages'
import { getConfig } from '@lib/config'
import { SECTION_IDS } from '@constants/site'
import { Monogram } from '@ui/Icons/Icons'
import { LocaleSwitch } from '@ui/LocaleSwitch/LocaleSwitch'
import { ThemeToggle } from '@ui/ThemeToggle/ThemeToggle'
import { cn } from '@utils/cn'

export const Nav = () => {
  const { t } = useTranslation('common')
  const config = getConfig()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn('relative z-[60] transition-all duration-500', scrolled ? 'py-2.5' : 'py-4')}
      >
        <div className="shell">
          <nav
            className={cn(
              'glass flex items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4',
              scrolled && 'nav-shadow',
            )}
          >
            <a href="#top" onClick={close} className="flex items-center gap-2.5 pl-1">
              <Monogram className="h-7 w-7 text-ink" />
              <span className="hidden text-sm font-medium tracking-tight text-ink sm:block">
                {config.name}
              </span>
            </a>

            <div className="hidden items-center gap-1 lg:flex">
              {SECTION_IDS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={cn(
                    'relative rounded-lg px-3 py-1.5 text-sm transition-colors',
                    active === id ? 'text-ink' : 'text-ink-3 hover:text-ink-2',
                  )}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-ink/[0.06] ring-1 ring-ink/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {t(`nav.${id}`)}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <LocaleSwitch className="hidden sm:flex" />
              <ThemeToggle />
              <a
                href="#contact"
                className="group hidden h-[38px] items-center gap-1.5 rounded-xl border border-line-2 bg-ink/[0.04] px-3.5 text-sm font-medium text-ink transition-all hover:bg-ink/[0.08] lg:flex"
              >
                {t('nav.cta')}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                aria-label={t('nav.menu')}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="grid h-[38px] w-[38px] place-items-center rounded-xl border border-line-2 bg-ink/[0.04] text-ink transition-colors hover:bg-ink/[0.08] lg:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {open ? (
                    <motion.span
                      key="x"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X className="h-[18px] w-[18px]" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu className="h-[18px] w-[18px]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-bg-1/90 backdrop-blur-2xl" onClick={close} />
            <div className="absolute inset-0 flex flex-col px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24">
              <ul className="flex flex-1 flex-col justify-center">
                {SECTION_IDS.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={close}
                      className={cn(
                        'group flex items-center justify-between border-b border-line py-4 text-[1.7rem] font-medium tracking-tight transition-colors',
                        active === id ? 'text-ink' : 'text-ink-2 hover:text-ink',
                      )}
                    >
                      <span>{t(`nav.${id}`)}</span>
                      <ArrowUpRight className="h-5 w-5 text-ink-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + SECTION_IDS.length * 0.05, duration: 0.4 }}
                className="mt-8 flex items-center justify-between gap-4"
              >
                <LocaleSwitch />
                <a
                  href="#contact"
                  onClick={close}
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-bg"
                >
                  {t('nav.cta')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
Nav.displayName = 'Nav'
