import Link from 'next/link'
import { useRouter } from 'next/router'
import { LOCALES, LOCALE_LABELS } from '@constants/site'
import { cn } from '@utils/cn'

export const LocaleSwitch = ({ className }: { className?: string }) => {
  const { pathname, query, locale } = useRouter()

  return (
    <div
      className={cn(
        'flex items-center gap-0.5 rounded-lg border border-line bg-ink/[0.03] p-0.5',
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
            'mono rounded-md px-1.5 py-1 text-[0.62rem] uppercase tracking-wider transition-colors',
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
