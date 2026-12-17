export const siteConfig = {
  name: 'Vincent Simonin',
  // Canonical production origin: every absolute URL (SEO, sitemap, manifest) derives from it.
  url: 'https://vincentsimonin.fr',
  links: {
    github: 'https://github.com/vincent-simonin-fr',
    linkedin: 'https://www.linkedin.com/in/vincentsimonin',
    email: 'mailto:vincent.simonin@hotmail.com',
  },
  // Digital business card (/card and its vCard). City: a proper noun, the same in every
  // language. Phone: null = left off the card and the vCard; international format
  // ('+33 6 12 34 56 78') adds a "Call" link and a TEL line.
  city: 'Dijon',
  phone: '+33 6 86 15 24 83' as string | null,
  authors: [{ name: 'Vincent Simonin', url: 'https://vincentsimonin.fr' }],
  // Brand fuchsia (light theme --accent) where a class can't reach: OG image, WebGL backdrop.
  color: '#c026d3',
}
