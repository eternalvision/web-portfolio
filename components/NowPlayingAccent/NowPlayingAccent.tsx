import { useEffect } from 'react'
import { pickAccent, toCss } from '@lib/accent'

const NOW_PLAYING_URL = 'https://spotify-widget.eternalvision.cc/api/now-playing'
const REFRESH_MS = 60_000
const SAMPLE_SIZE = 32

interface NowPlaying {
  state: 'playing' | 'paused' | 'idle'
  track: { id: string; thumbUrl: string | null } | null
}

const IMAGE_TIMEOUT_MS = 8_000

const readAccent = (url: string): Promise<string | null> =>
  new Promise((resolve) => {
    const image = new Image()
    const timer = window.setTimeout(() => resolve(null), IMAGE_TIMEOUT_MS)
    const finish = (value: string | null) => {
      window.clearTimeout(timer)
      resolve(value)
    }
    image.crossOrigin = 'anonymous'
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = SAMPLE_SIZE
        canvas.height = SAMPLE_SIZE
        const context = canvas.getContext('2d', { willReadFrequently: true })
        if (!context) {
          finish(null)
          return
        }
        context.drawImage(image, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE)
        const accent = pickAccent(context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data)
        finish(accent ? toCss(accent) : null)
      } catch {
        // A tainted canvas throws on getImageData.
        finish(null)
      }
    }
    image.onerror = () => finish(null)
    // A separate cache key: a copy of the cover cached without CORS would taint the canvas.
    image.src = `${url}${url.includes('?') ? '&' : '?'}accent`
  })

// Tints the site's accent with the cover of the track that plays now.
// Nothing playing, a grey cover or any error keeps the default accent from globals.css.
export const NowPlayingAccent = () => {
  useEffect(() => {
    const root = document.documentElement
    // The track whose accent is applied; it is set only after a result, so a failed read retries.
    let appliedTrack: string | null | undefined
    let request = 0
    let cancelled = false

    const apply = (accent: string | null) => {
      if (accent) {
        root.style.setProperty('--color-accent', accent)
      } else {
        root.style.removeProperty('--color-accent')
      }
    }

    const update = async () => {
      if (document.hidden) {
        return
      }
      const current = ++request
      try {
        const response = await fetch(NOW_PLAYING_URL, { cache: 'no-store' })
        const data = (await response.json()) as NowPlaying
        const track = data.state === 'playing' ? data.track : null
        const trackId = track?.id ?? null
        if (trackId === appliedTrack) {
          return
        }
        const accent = track?.thumbUrl ? await readAccent(track.thumbUrl) : null
        // A newer request or an unmount wins over this one.
        if (cancelled || current !== request) {
          return
        }
        apply(accent)
        if (accent || !track) {
          appliedTrack = trackId
        }
      } catch {
        // The widget is optional decoration; keep the current accent and retry on the next tick.
      }
    }

    const refresh = () => {
      void update()
    }
    refresh()
    const timer = window.setInterval(refresh, REFRESH_MS)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      cancelled = true
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return null
}
NowPlayingAccent.displayName = 'NowPlayingAccent'
