import type { ComponentType } from 'react'
import type { AppProps } from 'next/app'
import { appWithTranslation } from 'next-i18next/pages'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import nextI18NextConfig from '../next-i18next.config.js'
import { Background } from '@components/Background/Background'
import '../styles/globals.css'

const sans = Geist({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist-sans',
  display: 'swap',
})
const mono = Geist_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist-mono',
  display: 'swap',
})
const editorial = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument-serif',
  display: 'swap',
})

const App = ({ Component, pageProps }: AppProps) => (
  <div className={`${sans.variable} ${mono.variable} ${editorial.variable}`}>
    <Background />
    <div className="relative z-10">
      <Component {...pageProps} />
    </div>
  </div>
)

const TranslatedApp: ComponentType<AppProps> = appWithTranslation(App, nextI18NextConfig)

export default TranslatedApp
