/** @satisfies {import('next-i18next/pages').UserConfig} */
const config = {
  i18n: {
    defaultLocale: "en",
    locales: ["en", "cs", "ru", "uk"],
    localeDetection: false,
  },
  defaultNS: "common",
  localePath: "./public/locales",
  reloadOnPrerender: process.env.NODE_ENV === "development",
};

export default config;
