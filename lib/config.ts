export interface SiteConfig {
  name: string
  role: string
  email: string
  phone: string
  location: string
  geo: string
  socials: {
    github: string
    linkedin: string
  }
  resendTo: string
  resendFrom: string
  seo: {
    ogImage: string
    twitterHandle: string
  }
}

const fallback: SiteConfig = {
  name: 'Alexander Priadchenko',
  role: 'Senior Frontend / Platform Engineer',
  email: 'al.priadchenko@gmail.com',
  phone: '+420607443987',
  location: 'Prague, Czechia',
  geo: '50.0755° N, 14.4378° E',
  socials: {
    github: 'https://github.com/eternalvision',
    linkedin: 'https://www.linkedin.com/in/priadchenko',
  },
  resendTo: 'al.priadchenko@gmail.com',
  resendFrom: 'Portfolio <onboarding@resend.dev>',
  seo: {
    ogImage: '/api/og',
    twitterHandle: '',
  },
}

export const getConfig = (): SiteConfig => {
  if (typeof window !== 'undefined' && window.config) {
    return { ...fallback, ...(window.config as Partial<SiteConfig>) }
  }
  return fallback
}
