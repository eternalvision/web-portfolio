import { useEffect, type ComponentType } from "react";
import type { AppProps } from "next/app";
import { appWithTranslation, useTranslation } from "next-i18next/pages";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import {
  Cormorant_Garamond,
  Geist,
  Geist_Mono,
  Instrument_Serif,
  Roboto_Flex,
} from "next/font/google";
import nextI18NextConfig from "../next-i18next.config.js";
import { Background } from "@components/Background/Background";
import { NowPlayingAccent } from "@components/NowPlayingAccent/NowPlayingAccent";
import "../styles/globals.css";

const sans = Geist({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-geist-sans",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-geist-mono",
  display: "swap",
});
const editorial = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
  // Without this the Latin font's local fallback (Times New Roman) would draw Cyrillic before Cormorant.
  adjustFontFallback: false,
});

// Headlines: a variable grotesk whose width axis carries the headline animation.
const display = Roboto_Flex({
  subsets: ["latin", "latin-ext", "cyrillic"],
  axes: ["wdth"],
  variable: "--font-roboto-flex",
  display: "swap",
});
// Instrument Serif has no Cyrillic; Cyrillic glyphs of the accent word fall back to this italic.
const editorialCyrillic = Cormorant_Garamond({
  subsets: ["cyrillic"],
  weight: "500",
  style: "italic",
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

const App = ({ Component, pageProps }: AppProps) => {
  const { i18n } = useTranslation("common");
  useEffect(() => {
    document.documentElement.lang = i18n.language ?? "en";
  }, [i18n.language]);

  return (
    <div
      className={`${sans.variable} ${mono.variable} ${editorial.variable} ${display.variable} ${editorialCyrillic.variable}`}>
      <ThemeProvider
        attribute="data-theme"
        defaultTheme="dark"
        enableSystem={false}
        themes={["dark", "light"]}>
        <Background />
        <NowPlayingAccent />
        <div className="relative z-10">
          <MotionConfig reducedMotion="user">
            <Component {...pageProps} />
          </MotionConfig>
        </div>
      </ThemeProvider>
    </div>
  );
};

const TranslatedApp: ComponentType<AppProps> = appWithTranslation(App, nextI18NextConfig);

export default TranslatedApp;
