import type { Phase, Project } from 'components/projects/project.types'

export type MenuItem = {
  label: string
  title: string
  to: string
  items?: MenuItem[]
}

export type Dictionary = {
  locale: string
  homePage: {
    /** Home <title> and og:title (≤ 60 chars, starts with the name). */
    title: string
    description: string
    deployButtonLabel: string
    firstScreen: {
      salutation: string
      /** h1: before + accent (fuchsia) + after. */
      hook: { before: string; accent: string; after: string }
      subline: string
    }
    labelButtonToSkills: string
    /** Client and employer names, shown as text (no logos: usage rights unchecked). */
    references: { title: string; names: string[] }
    /** Home teaser of the projects page: `ids` are `projects.items[].id`. */
    featured: { kicker: string; ids: string[]; allProjects: string }
    /** IT career only (nothing before 2020). */
    career: {
      title: string
      text: string
      items: { year: string; title: string; detail: string }[]
      certifications: string
    }
    contactCta: { text: string; button: string }
    /** "How I work": the 5 phases, each backed by a real project. */
    method: {
      title: string
      proofLabel: string
      steps: Record<Phase, { title: string; text: string; proof: string }>
    }
  }
  navigation: MenuItem[]
  /** Short label of each lifecycle phase. */
  phases: Record<Phase, string>
  projects: {
    title: string
    intro: string
    roleLabel: string
    /** Prefix of the screen-reader sentence listing the covered phases. */
    phasesLabel: string
    items: Project[]
  }
  /** Screen-reader names of icon-only controls and landmarks (never shown). */
  a11y: {
    mainNav: string
    openMenu: string
    closeMenu: string
    openLanguageMenu: string
    languageMenu: string
    scrollToTop: string
    /** Theme button: names the theme it switches to. */
    lightTheme: string
    darkTheme: string
    github: string
    linkedin: string
    email: string
    /** Toast region; Alt+T is react-toastify's shortcut to reach it. */
    notifications: string
  }
  /** Digital business card (/card), opened from a QR code or an NFC tag. */
  card: {
    /** <title> of the page (noindex: the card repeats the home page). */
    title: string
    description: string
    /** Under the name, and the vCard's TITLE. */
    jobTitle: string
    pitch: string
    /** The vCard's country (ADR); the city is siteConfig.city. */
    country: string
    /** Button that downloads the vCard (iOS and Android open "Add contact"). */
    saveContact: string
    email: string
    call: string
    projects: string
    share: string
    /** Title of the system share sheet. */
    shareTitle: string
    /** Toast when the browser can't share and the link is copied instead. */
    linkCopied: string
    /** Under the QR code, on a phone. */
    qrCaption: string
    /** Under the QR code from md (computer, tablet): invites to open the card on a phone. */
    qrCaptionDesktop: string
    /** Accessible name of the QR code image. */
    qrLabel: string
  }
  notFound: {
    /** The page's h1, for screen readers only (the scene shows the 404). */
    tagline: string
    buttonLabel: string
    /** Sprayed on the wall behind the scene, one sentence per side (2 items). */
    quote: string[]
  }
  contactForm: {
    title: string
    firstNameLabel: string
    lastNameLabel: string
    emailLabel: string
    messageLabel: string
    submitButton: string
    resetButton: string
    firstNameError: string
    lastNameError: string
    emailError: string
    messageError: string
    successMessage: string
    errorMessage: string
    /** One message per minute per browser (EmailJS limitRate, status 429). */
    rateLimitMessage: string
    /** Followed by the e-mail address, after errorMessage / rateLimitMessage. */
    errorFallback: string
    /** Under the form, before the direct e-mail and LinkedIn links. */
    otherChannels: string
  }
}
