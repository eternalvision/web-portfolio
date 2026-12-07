import Script from 'next/script'
import { cn } from '@utils/cn'

const WIDGET_SCRIPT = 'https://spotify-widget.eternalvision.cc/widget.js'

// The live em-spotify-widget: the script registers <spotify-widget>, which reads its API
// from the script's origin and updates the track and the progress by itself.
export const SpotifyWidget = ({ className }: { className?: string }) => (
  <div className={cn('block', className)}>
    <spotify-widget
      layout="horizontal"
      cover-colors="true"
      cover-blur="true"
      cover-bleed="true"
      width="384"
    />
    <Script src={WIDGET_SCRIPT} strategy="lazyOnload" />
  </div>
)
SpotifyWidget.displayName = 'SpotifyWidget'
