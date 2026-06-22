import type { SiteConfig } from '@lib/config'

declare global {
  interface Window {
    config?: Partial<SiteConfig>
  }
}

export {}
