import { SpotifyMark } from '@ui/Icons/Icons'
import { cn } from '@utils/cn'
import Image from 'next/image'

const WIDGET_ORIGIN = 'https://spotify-widget.eternalvision.cc'

const cardUrl = new URL('/card.svg', WIDGET_ORIGIN)
cardUrl.search = new URLSearchParams({
  layout: 'horizontal',
  'cover-colors': 'true',
  hide: 'label,logo,progress,wave-progress',
}).toString()

// The card is an image of what plays now; /open redirects to that track in Spotify.
const CARD_URL = cardUrl.toString()
const OPEN_URL = new URL('/open', WIDGET_ORIGIN).toString()

export const SpotifyWidget = ({ className }: { className?: string }) => (
  <a
    href={OPEN_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      'group block overflow-hidden rounded-2xl border border-line bg-ink/[0.015] p-3 transition-colors hover:border-line-2',
      className,
    )}
  >
    <div className="mb-2.5 flex items-center gap-2 px-1">
      <SpotifyMark className="h-3.5 w-3.5 text-ink-3 transition-colors group-hover:text-accent" />
      <span className="mono text-[0.6rem] uppercase tracking-[0.16em] text-ink-4">Spotify</span>
    </div>
    <Image
      src={CARD_URL}
      alt="Spotify - currently playing"
      width={320}
      height={160}
      sizes="(max-width: 640px) calc(100vw - 6rem), 384px"
      unoptimized
      loading="lazy"
      className="block h-auto w-full rounded-xl"
    />
  </a>
)
SpotifyWidget.displayName = 'SpotifyWidget'
