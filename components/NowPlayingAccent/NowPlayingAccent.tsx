import { useEffect } from 'react'
import { pickAccent, toCss } from '@lib/accent'

const NOW_PLAYING_URL = 'https://spotify-widget.eternalvision.cc/api/now-playing'
const REFRESH_MS = 60_000
const SAMPLE_SIZE = 32

interface NowPlaying {
  state: 'playing' | 'paused' | 'idle'
  track: { id: string; thumbUrl: string | null } | null
}

const readAccent = (url: string): Promise<string | null> =>
  new Promise((resolve) => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = SAMPLE_SIZE
      canvas.height = SAMPLE_SIZE
      const context = canvas.getContext('2d', { willReadFrequently: true })
      if (!context) {
        resolve(null)
        return
      }
      context.drawImage(image, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE)
      const accent = pickAccent(context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data)
      resolve(accent ? toCss(accent) : null)
    }
    image.onerror = () => resolve(null)
    // A separate cache key: a copy of the cover cached without CORS would taint the canvas.
    image.src = `${url}${url.includes('?') ? '&' : '?'}accent`
  })

// Tints the site's accent with the cover of the track that plays now.
// Nothing playing, a grey cover or any error keeps the default accent from globals.css.
export const NowPlayingAccent = () => {
  useEffect(() => {
    const root = document.documentElement
    let trackId: string | null = null
    let cancelled = false

    const update = async () => {
      if (document.hidden) {
        return
      }
      try {
        const response = await fetch(NOW_PLAYING_URL, { cache: 'no-store' })
        const data = (await response.json()) as NowPlaying
        const track = data.state === 'playing' ? data.track : null
        if (track?.id === trackId) {
          return
        }
        trackId = track?.id ?? null
        const accent = track?.thumbUrl ? await readAccent(track.thumbUrl) : null
        if (cancelled) {
          return
        }
        if (accent) {
          root.style.setProperty('--color-accent', accent)
          root.dataset.nowPlaying = 'true'
        } else {
          root.style.removeProperty('--color-accent')
          delete root.dataset.nowPlaying
        }
      } catch {
        // The widget is optional decoration; keep the default accent.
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
