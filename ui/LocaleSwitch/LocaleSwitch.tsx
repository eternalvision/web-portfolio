import Link from 'next/link'
import { useRouter } from 'next/router'
import { LOCALES, LOCALE_LABELS } from '@constants/site'
import { cn } from '@utils/cn'

export const LocaleSwitch = ({ className }: { className?: string }) => {
  const { pathname, query, locale } = useRouter()

  return (
    <div
      className={cn(
        'flex h-[38px] items-stretch gap-0.5 rounded-xl border border-line-2 bg-ink/[0.04] p-[3px]',
        className,
      )}
    >
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={{ pathname, query }}
          locale={l}
          scroll={false}
          aria-current={l === locale ? 'true' : undefined}
          className={cn(
            'mono flex items-center rounded-lg px-2 text-[0.62rem] uppercase tracking-wider transition-colors',
            l === locale ? 'bg-ink/[0.08] text-ink' : 'text-ink-4 hover:text-ink-2',
          )}
        >
          {LOCALE_LABELS[l]}
        </Link>
      ))}
    </div>
  )
}
LocaleSwitch.displayName = 'LocaleSwitch'
