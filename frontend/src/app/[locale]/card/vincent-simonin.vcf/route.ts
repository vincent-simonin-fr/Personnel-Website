import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { getDictionary } from 'i18n/getDictionary'
import { locales } from 'i18n/locales'
import { siteConfig } from 'site/siteConfig'

// The card's "Save contact" file, one per language (job title, country). Built once at
// build time like the pages: served as a static file from the CDN. The ".vcf" in the path
// makes the proxy skip it (it looks like a file), so no locale rewrite or page headers.
export const dynamic = 'force-static'
export const dynamicParams = false

export async function generateStaticParams() {
  return locales.map(({ key }) => ({ locale: key }))
}

/** vCard text value: backslash, comma, semicolon and newline escaped (RFC 6350 3.4). */
const escape = (value: string) =>
  value.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\r?\n/g, '\\n')

/** Lines of at most 75 octets, continued by a CRLF + space (RFC 6350 3.2). Cut on code
 *  points, never inside a multi-byte UTF-8 character. */
const fold = (line: string) => {
  const parts: string[] = []
  let current = ''
  let bytes = 0
  for (const char of line) {
    const size = Buffer.byteLength(char)
    // Continuation lines start with a space, which counts in their 75 octets.
    const limit = parts.length === 0 ? 75 : 74
    if (bytes + size > limit) {
      parts.push(current)
      current = ''
      bytes = 0
    }
    current += char
    bytes += size
  }
  parts.push(current)
  return parts.join('\r\n ')
}

type Props = { params: Promise<{ locale: string }> }

export async function GET(_request: Request, { params }: Props) {
  const { locale } = await params
  const { card, homePage } = await getDictionary(locale)
  const [firstName, ...lastNames] = siteConfig.name.split(' ')
  const email = siteConfig.links.email.replace('mailto:', '')
  // The brand monogram as the contact's picture (the build runs in frontend/).
  const photo = (
    await readFile(join(process.cwd(), 'public/favicons/android-chrome-192x192.png'))
  ).toString('base64')

  // vCard 3.0, not 4.0: the version iOS Contacts and Android (Google Contacts) both import
  // without loss. itemN.X-ABLabel names the URLs on iOS; Android shows them unnamed.
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escape(lastNames.join(' '))};${escape(firstName)};;;`,
    `FN:${escape(siteConfig.name)}`,
    `TITLE:${escape(card.jobTitle)}`,
    `EMAIL;TYPE=INTERNET,WORK:${email}`,
    ...(siteConfig.phone
      ? [`TEL;TYPE=CELL:${siteConfig.phone.replace(/\s/g, '')}`]
      : []),
    `ADR;TYPE=WORK:;;;${escape(siteConfig.city)};;;${escape(card.country)}`,
    `URL;TYPE=WORK:${siteConfig.url}/${locale}`,
    `item1.URL:${siteConfig.links.linkedin}`,
    'item1.X-ABLabel:LinkedIn',
    `item2.URL:${siteConfig.links.github}`,
    'item2.X-ABLabel:GitHub',
    `NOTE:${escape(homePage.description)}`,
    `PHOTO;ENCODING=b;TYPE=PNG:${photo}`,
    'END:VCARD',
  ]

  return new Response(lines.map(fold).join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="vincent-simonin.vcf"',
    },
  })
}
