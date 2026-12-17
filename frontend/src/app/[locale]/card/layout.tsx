import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { getDictionary } from 'i18n/getDictionary'
import { pageMetadata } from 'seo/MetadataSite'

type Props = { children: ReactNode; params: Promise<{ locale: string }> }

// Metadata in a layout, not in page.tsx: see contact/layout.tsx (og:image kept).
// noindex, not in the sitemap: the card repeats the home page in a few lines, it is reached
// from a QR code, an NFC tag or a shared link, not from search results.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const { card } = await getDictionary(locale)
  return {
    ...pageMetadata(locale, '/card', card.title, card.description),
    robots: { index: false, follow: true },
  }
}

const CardLayout = ({ children }: Props) => children

export default CardLayout
