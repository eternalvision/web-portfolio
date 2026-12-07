import Script from 'next/script'
import { SpotifyMark } from '@ui/Icons/Icons'
import { cn } from '@utils/cn'

const WIDGET_ORIGIN = 'https://spotify-widget.eternalvision.cc'
const WIDGET_SCRIPT = `${WIDGET_ORIGIN}/widget.js`
// Redirects to the track that plays now.
const OPEN_URL = `${WIDGET_ORIGIN}/open`

// The live em-spotify-widget: the script registers <spotify-widget>, which reads its API
// from the script's origin and updates the track and the progress by itself.
export const SpotifyWidget = ({ className }: { className?: string }) => (
  <div
    className={cn(
      'group overflow-hidden rounded-2xl border border-line bg-ink/[0.015] p-3 transition-colors hover:border-line-2',
      className,
    )}
  >
    <a
      href={OPEN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mb-2.5 flex items-center gap-2 px-1"
    >
      <SpotifyMark className="h-3.5 w-3.5 text-ink-3 transition-colors group-hover:text-accent" />
      <span className="mono text-[0.6rem] uppercase tracking-[0.16em] text-ink-4">Spotify</span>
    </a>
    <spotify-widget layout="horizontal" cover-colors="true" hide="label,logo" />
    <Script src={WIDGET_SCRIPT} strategy="lazyOnload" />
  </div>
)
SpotifyWidget.displayName = 'SpotifyWidget'
