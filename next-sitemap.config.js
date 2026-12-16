const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://alexander-priadchenko.dev").replace(
  /\/$/,
  "",
);

const alternateRefs = [
  { href: siteUrl, hreflang: "en", hrefIsAbsolute: true },
  { href: `${siteUrl}/cs`, hreflang: "cs", hrefIsAbsolute: true },
  { href: `${siteUrl}/ru`, hreflang: "ru", hrefIsAbsolute: true },
  { href: `${siteUrl}/uk`, hreflang: "uk", hrefIsAbsolute: true },
  { href: siteUrl, hreflang: "x-default", hrefIsAbsolute: true },
];

/** @satisfies {import('next-sitemap').IConfig} */
const config = {
  siteUrl,
  generateRobotsTxt: true,
  transform: async (_config, path) => ({ loc: path, alternateRefs }),
};

export default config;
