export interface SiteConfig {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  geo: string;
  socials: {
    github: string;
    linkedin: string;
    spotify: string;
    telegram: string;
    instagram: string;
  };
  resendTo: string;
  resendFrom: string;
  seo: {
    ogImage: string;
    twitterHandle: string;
  };
}

const fallback: SiteConfig = {
  name: "Alexander Priadchenko",
  role: "Full-Stack & DevOps Engineer",
  email: "al.priadchenko@gmail.com",
  phone: "+420607443987",
  location: "Prague, Czechia",
  geo: "50.0755° N, 14.4378° E",
  socials: {
    github: "https://github.com/eternalvision",
    linkedin: "https://www.linkedin.com/in/priadchenko",
    spotify: "https://open.spotify.com/user/31csja3bnd7oq3igyhi5xauxdceu",
    telegram: "https://t.me/lxrmpr",
    instagram: "https://www.instagram.com/lxrmpr/",
  },
  resendTo: "al.priadchenko@gmail.com",
  resendFrom: "Alexander Priadchenko <noreply@portfolio.eternalvision.cc>",
  seo: {
    ogImage: "/api/og",
    twitterHandle: "",
  },
};

export const getConfig = (): SiteConfig => {
  if (typeof window !== "undefined" && window.config) {
    return { ...fallback, ...window.config };
  }
  return fallback;
};
