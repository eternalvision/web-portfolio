import Head from "next/head";
import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import { generateNextSeo } from "next-seo/pages";
import { useTranslation } from "next-i18next/pages";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import nextI18NextConfig from "../next-i18next.config.js";
import { LOCALES, LOCALE_NAMES } from "@constants/site";
import { getConfig } from "@lib/config";
import { Nav } from "@components/Nav/Nav";
import { Hero } from "@components/Hero/Hero";
import { Marquee } from "@components/Marquee/Marquee";
import { ValueProps } from "@components/ValueProps/ValueProps";
import { Experience } from "@components/Experience/Experience";
import { CaseStudies } from "@components/CaseStudies/CaseStudies";
import { Skills } from "@components/Skills/Skills";
import { Approach } from "@components/Approach/Approach";
import { Contact } from "@components/Contact/Contact";
import { Footer } from "@components/Footer/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio.eternalvision.cc";
const localized = (locale: string) => (locale === "en" ? siteUrl : `${siteUrl}/${locale}`);

const Home = () => {
  const { t } = useTranslation("common");
  const { locale = "en" } = useRouter();
  const config = getConfig();
  const url = localized(locale);

  return (
    <>
      <Head>
        {generateNextSeo({
          title: t("seo.title"),
          description: t("seo.description"),
          canonical: url,
          openGraph: {
            type: "profile",
            title: t("seo.title"),
            description: t("seo.description"),
            url,
            siteName: config.name,
            locale: LOCALE_NAMES[locale] ?? "en_US",
            images: [
              {
                url: `${siteUrl}${config.seo.ogImage}`,
                width: 1200,
                height: 630,
                alt: t("seo.title"),
              },
            ],
          },
          twitter: { cardType: "summary_large_image" },
          languageAlternates: [
            ...LOCALES.map((l) => ({ hrefLang: l, href: localized(l) })),
            { hrefLang: "x-default", href: siteUrl },
          ],
          additionalMetaTags: [
            { name: "author", content: config.name },
            {
              name: "keywords",
              content:
                "Alexander Priadchenko, Full-Stack Engineer, DevOps, Frontend Platform, React, TypeScript, Svelte, Node.js, Fintech, Crypto, Travel, Monorepo, Turborepo, Next.js, ECMact, Prague",
            },
            { name: "twitter:image", content: `${siteUrl}${config.seo.ogImage}` },
            { name: "twitter:image:alt", content: t("seo.title") },
          ],
        })}
      </Head>
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <div className="mt-24 sm:mt-28">
          <Marquee />
        </div>
        <ValueProps />
        <Experience />
        <CaseStudies />
        <Skills />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"], nextI18NextConfig)),
  },
});
