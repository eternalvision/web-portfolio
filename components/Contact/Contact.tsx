import { Mail, Phone, MapPin, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'next-i18next/pages'
import { getConfig } from '@lib/config'
import { GithubMark, LinkedinMark } from '@ui/Icons/Icons'
import { SectionHeading } from '@ui/SectionHeading/SectionHeading'
import { ContactForm } from '@components/ContactForm/ContactForm'
import { Reveal } from '@ui/Reveal/Reveal'

type ChannelIcon = LucideIcon | typeof GithubMark

export const Contact = () => {
  const { t } = useTranslation('common')
  const config = getConfig()

  const channels: Array<{
    icon: ChannelIcon
    label: string
    value: string
    href: string
    external: boolean
  }> = [
    {
      icon: Mail,
      label: t('contact.channels.email'),
      value: config.email,
      href: `mailto:${config.email}`,
      external: false,
    },
    {
      icon: Phone,
      label: t('contact.channels.phone'),
      value: config.phone,
      href: `tel:${config.phone}`,
      external: false,
    },
    {
      icon: GithubMark,
      label: t('contact.channels.github'),
      value: 'eternalvision',
      href: config.socials.github,
      external: true,
    },
    {
      icon: LinkedinMark,
      label: t('contact.channels.linkedin'),
      value: 'priadchenko',
      href: config.socials.linkedin,
      external: true,
    },
  ]

  return (
    <section id="contact" className="section-pad scroll-mt-24">
      <div className="shell">
        <SectionHeading
          index="06"
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          titleAccent={t('contact.titleAccent')}
          description={t('contact.description')}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass flex h-full flex-col justify-between gap-8 rounded-[24px] p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="live-dot" />
                  <span className="mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-2">
                    {t('contact.availability')}
                  </span>
                </div>
                <p className="mt-6 text-lg leading-relaxed text-ink-2">
                  {t('contact.directIntro')}
                </p>
              </div>

              <ul className="space-y-1">
                {channels.map((c) => {
                  const Icon = c.icon
                  return (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target={c.external ? '_blank' : undefined}
                        rel={c.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-ink/[0.04]"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-ink/[0.03] text-ink-2 transition-colors group-hover:text-accent">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="mono block text-[0.62rem] uppercase tracking-wider text-ink-4">
                            {c.label}
                          </span>
                          <span className="block truncate text-sm text-ink">{c.value}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-2" />
                      </a>
                    </li>
                  )
                })}
                <li className="flex items-center gap-4 rounded-xl px-3 py-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-ink/[0.03] text-ink-2">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="mono block text-[0.62rem] uppercase tracking-wider text-ink-4">
                      {t('contact.channels.location')}
                    </span>
                    <span className="block text-sm text-ink">{config.location}</span>
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass overflow-hidden rounded-[24px]">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
Contact.displayName = 'Contact'
