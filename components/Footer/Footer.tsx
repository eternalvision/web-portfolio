import { ArrowUp } from 'lucide-react'
import { useTranslation } from 'next-i18next/pages'
import { getConfig } from '@lib/config'
import { SECTION_IDS, resumeHref } from '@constants/site'
import { GithubMark, LinkedinMark, TelegramMark, Monogram, InstagramMark } from '@ui/Icons/Icons'
import { SpotifyWidget } from '@components/SpotifyWidget/SpotifyWidget'

const SocialLink = ({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-ink/[0.03] text-ink-2 transition-all hover:border-line-2 hover:text-ink"
  >
    {children}
  </a>
)

export const Footer = () => {
  const { t, i18n } = useTranslation('common')
  const config = getConfig()
  const year = new Date().getFullYear()

  return (
    <footer className="relative">
      <div className="shell pb-12 pt-2">
        <div className="glass rounded-[28px] px-7 py-12 sm:px-10">
          <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <Monogram className="h-8 w-8 text-ink" />
                <span className="text-base font-medium tracking-tight text-ink">{config.name}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-2">
                {config.role}. {t('footer.tagline')}
              </p>
              <SpotifyWidget className="mt-6" />
              <div className="mt-4 flex items-center gap-3">
                <SocialLink href={config.socials.github} label="GitHub">
                  <GithubMark className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={config.socials.linkedin} label="LinkedIn">
                  <LinkedinMark className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={config.socials.telegram} label="Telegram">
                  <TelegramMark className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={config.socials.instagram} label="Instagram">
                  <InstagramMark className="h-4 w-4" />
                </SocialLink>
              </div>
            </div>

            <div className="flex gap-14">
              <nav className="flex flex-col gap-3">
                <span className="label mb-1">{t('footer.navigate')}</span>
                {SECTION_IDS.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="text-sm text-ink-2 transition-colors hover:text-ink"
                  >
                    {t(`nav.${id}`)}
                  </a>
                ))}
              </nav>
              <div className="flex flex-col gap-3">
                <span className="label mb-1">{t('footer.direct')}</span>
                <a
                  href={`mailto:${config.email}`}
                  className="text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  {config.email}
                </a>
                <a
                  href={`tel:${config.phone}`}
                  className="text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  {config.phone}
                </a>
                <a
                  href={resumeHref(i18n.language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  {t('footer.resume')}
                </a>
                <span className="text-sm text-ink-3">{config.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <p className="mono text-[0.7rem] text-ink-4">
              © {year} {config.name} — {t('footer.rights')}
            </p>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 text-[0.7rem] text-ink-3 transition-colors hover:text-ink"
            >
              <span className="mono uppercase tracking-wider">{t('footer.backToTop')}</span>
              <span className="grid h-7 w-7 place-items-center rounded-lg border border-line transition-colors group-hover:border-line-2">
                <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
Footer.displayName = 'Footer'
