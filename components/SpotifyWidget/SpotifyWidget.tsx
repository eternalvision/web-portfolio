import { themeColors } from '@constants/theme.generated'
import { SpotifyMark } from '@ui/Icons/Icons'
import { cn } from '@utils/cn'
import Image from 'next/image'

const SPOTIFY_UID = '31csja3bnd7oq3igyhi5xauxdceu'
const widgetUrl = new URL('https://spotify-github-profile.kittinanx.com/api/view')

widgetUrl.search = new URLSearchParams({
  uid: SPOTIFY_UID,
  cover_image: 'true',
  theme: 'natemoo-re',
  show_offline: 'true',
  background_color: themeColors.bg.slice(1),
  interchange: 'true',
  profanity: 'false',
  hide_remaster: 'false',
  mode: 'dark',
  bar_color: themeColors.accent.slice(1),
  bar_color_cover: 'true',
}).toString()

const WIDGET_URL = widgetUrl.toString()
const redirectUrl = new URL('https://spotify-github-profile.kittinanx.com/api/view')
redirectUrl.search = new URLSearchParams({ uid: SPOTIFY_UID, redirect: 'true' }).toString()
const REDIRECT_URL = redirectUrl.toString()

export const SpotifyWidget = ({ className }: { className?: string }) => {
  return (
    <a
      href={REDIRECT_URL}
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
        src={WIDGET_URL}
        alt="Spotify — currently playing"
        width={460}
        height={152}
        sizes="(max-width: 640px) calc(100vw - 6rem), 384px"
        unoptimized
        loading="lazy"
        className="block h-auto w-full rounded-lg"
      />
    </a>
  )
}
SpotifyWidget.displayName = 'SpotifyWidget'
