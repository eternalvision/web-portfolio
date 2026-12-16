import Document, { Html, Head, Main, NextScript, type DocumentContext } from "next/document";
import Script from "next/script";
import { getConfig } from "@lib/config";
import { themeColors } from "@constants/theme.generated";

const cfg = getConfig();
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alexander-priadchenko.dev";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name: cfg.name,
      jobTitle: cfg.role,
      email: `mailto:${cfg.email}`,
      telephone: cfg.phone,
      url: siteUrl,
      image: `${siteUrl}/alexander-face-404.jpeg`,
      address: { "@type": "PostalAddress", addressLocality: "Prague", addressCountry: "CZ" },
      sameAs: [cfg.socials.github, cfg.socials.linkedin, cfg.socials.telegram, cfg.socials.spotify],
      knowsAbout: [
        "React",
        "TypeScript",
        "Svelte",
        "Node.js",
        "Frontend Architecture",
        "Fintech",
        "Crypto",
        "Monorepos",
        "CI/CD",
        "DevOps",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      url: siteUrl,
      name: cfg.name,
      inLanguage: ["en", "cs", "ru", "uk"],
      about: { "@id": `${siteUrl}#person` },
    },
  ],
};

export default class MyDocument extends Document<{ locale?: string }> {
  static override async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps, locale: ctx.locale };
  }

  override render() {
    const locale = this.props.locale ?? "en";
    return (
      <Html lang={locale} suppressHydrationWarning>
        <Head>
          <Script id="config" src="/config.js" strategy="beforeInteractive" />
          <script
            dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
          />
          <link rel="icon" type="image/svg+xml" href="/icon.svg" />
          <meta name="theme-color" content={themeColors.bg} />
          <meta name="color-scheme" content="dark light" />
          <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
