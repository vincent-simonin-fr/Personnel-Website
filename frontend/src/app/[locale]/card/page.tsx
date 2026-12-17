import Image from 'next/image'
import Link from 'next/link'
import { ReactNode } from 'react'
import { buttonVariants, cn } from '@heroui/styles'
import { getDictionary } from 'i18n/getDictionary'
import { siteConfig } from 'site/siteConfig'
import EmailSvg from 'components/ui/svg/EmailSvg'
import GithubSvg from 'components/ui/svg/GithubSvg'
import LinkedinSvg from 'components/ui/svg/LinkedinSvg'
import PhoneSvg from 'components/ui/svg/PhoneSvg'
import QrCodeSvg from 'components/card/QrCodeSvg'
import ShareCardButton from 'components/card/ShareCardButton'

type Props = { params: Promise<{ locale: string }> }

const emailAddress = siteConfig.links.email.replace('mailto:', '')

// A link tile: whole tile clickable, touch target over 44px. Border turns fuchsia on
// hover, the site's link signal (DESIGN.md). Stacked (icon over label): three fit a row
// on a 320px screen.
const tileClassName =
  'flex items-center justify-center rounded-large border-1 border-primary-700 px-2 text-primary-50 transition-colors duration-300 hover:border-accent'
const rowTileClassName = cn(tileClassName, 'h-12 gap-2')
const stackedTileClassName = cn(tileClassName, 'h-18 flex-col gap-1.5 text-sm')

type TileProps = {
  href: string
  label: string
  icon: ReactNode
  external?: boolean
  ariaLabel?: string
  stacked?: boolean
}

const Tile = ({ href, label, icon, external, ariaLabel, stacked }: TileProps) => (
  <li>
    <a
      className={stacked ? stackedTileClassName : rowTileClassName}
      href={href}
      aria-label={ariaLabel}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      <span aria-hidden className='shrink-0'>
        {icon}
      </span>
      {label}
    </a>
  </li>
)

// Digital business card: what a visitor needs after scanning the QR code or tapping the
// NFC card, on one phone screen. Same glass card as the contact page.
// Made for phones. From md (768px), a computer or a tablet: the card becomes two columns
// with the QR code up front ("open it on your phone"), the save button and three links;
// tiles and share button are phone only. Breakpoints only (CSS, no user-agent sniffing):
// the page stays prerendered and a link opened on a computer is never a dead end.
const Card = async ({ params }: Props) => {
  const { locale } = await params
  const { card, a11y, contactForm } = await getDictionary(locale)
  const iconSize = 20

  return (
    <div className='flex w-full flex-1 items-center justify-center px-4 py-8'>
      <article className='flex w-full max-w-sm flex-col items-center gap-6 rounded-3xl border border-primary-800 bg-background/70 p-6 text-center shadow-2xl backdrop-blur-xl md:max-w-3xl md:flex-row md:gap-12 md:p-10 md:text-left'>
        <div className='flex w-full flex-col items-center gap-6 md:items-start'>
          {/* The brand monogram (favicon), not a photo: none is published on the site. */}
          <Image
            src='/favicons/android-chrome-192x192.png'
            alt=''
            width={88}
            height={88}
            className='rounded-2xl'
            preload
            fetchPriority='high'
          />

          <header className='flex flex-col gap-1'>
            <h1 className='text-3xl font-semibold text-balance text-primary-50'>
              {siteConfig.name}
            </h1>
            <p className='text-lg text-balance text-primary-100'>{card.jobTitle}</p>
            <p className='text-sm tracking-wider uppercase'>
              {siteConfig.city}, {card.country}
            </p>
          </header>

          <p className='text-pretty'>{card.pitch}</p>

          {/* Plain <a>, not next/link: a file from a route handler, no prefetch. No
              `download` attribute: iOS Safari then shows the contact sheet instead of
              saving the file to Files. Kept on computers: macOS Contacts and Outlook
              open it too. */}
          <a
            className={cn(
              buttonVariants(),
              'h-11 w-full rounded-full bg-primary-50 text-base text-primary-900',
            )}
            href={`/${locale}/card/vincent-simonin.vcf`}
            type='text/vcard'>
            {card.saveContact}
          </a>

          {/* Phone: every link, as large tiles. */}
          <div className='flex w-full flex-col gap-3 md:hidden'>
            <ul className='grid grid-cols-3 gap-3'>
              <Tile
                href={siteConfig.links.email}
                label={card.email}
                ariaLabel={`${card.email} : ${emailAddress}`}
                icon={<EmailSvg size={iconSize} style={{ transform: 'none' }} />}
                stacked
              />
              <Tile
                href={siteConfig.links.linkedin}
                label='LinkedIn'
                ariaLabel={a11y.linkedin}
                icon={<LinkedinSvg size={iconSize} />}
                external
                stacked
              />
              <Tile
                href={siteConfig.links.github}
                label='GitHub'
                ariaLabel={a11y.github}
                icon={<GithubSvg size={iconSize} />}
                external
                stacked
              />
            </ul>
            <ul className={cn('grid gap-3', siteConfig.phone && 'grid-cols-2')}>
              {siteConfig.phone && (
                <Tile
                  href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                  label={card.call}
                  ariaLabel={`${card.call} ${siteConfig.phone}`}
                  icon={<PhoneSvg size={iconSize} />}
                />
              )}
              <li>
                <Link className={rowTileClassName} href={`/${locale}/projects`}>
                  {card.projects}
                </Link>
              </li>
            </ul>
          </div>

          {/* Computer: e-mail, LinkedIn and the contact form. Labels on one line, tiles at
              their natural width, sharing the row; a long label (German) wraps the tile. */}
          <ul className='hidden w-full flex-wrap gap-3 *:flex-auto md:flex [&_a]:whitespace-nowrap'>
            <Tile
              href={siteConfig.links.email}
              label={card.email}
              ariaLabel={`${card.email} : ${emailAddress}`}
              icon={<EmailSvg size={iconSize} style={{ transform: 'none' }} />}
            />
            <Tile
              href={siteConfig.links.linkedin}
              label='LinkedIn'
              ariaLabel={a11y.linkedin}
              icon={<LinkedinSvg size={iconSize} />}
              external
            />
            <li>
              <Link className={rowTileClassName} href={`/${locale}/contact`}>
                {contactForm.title}
              </Link>
            </li>
          </ul>

          {/* Phone only: the share sheet is a phone feature (a computer copies the link). */}
          <div className='w-full md:hidden'>
            <ShareCardButton />
          </div>
        </div>

        {/* Phone: to show on screen (open the card, hand it over). Computer: the way to get
            the card onto a phone, larger. White quiet zone around the code: scanners need
            it, in both themes. */}
        <figure className='flex flex-col items-center gap-2 md:shrink-0'>
          <div className='rounded-large bg-white p-4'>
            <QrCodeSvg
              className='size-44 md:size-56'
              role='img'
              aria-label={card.qrLabel}
            />
          </div>
          <figcaption className='text-sm text-balance md:max-w-64 md:text-center'>
            <span className='md:hidden'>{card.qrCaption}</span>
            <span className='hidden md:inline'>{card.qrCaptionDesktop}</span>
          </figcaption>
          <p className='text-sm text-brand'>
            {siteConfig.url.replace('https://', '')}/card
          </p>
        </figure>
      </article>
    </div>
  )
}

export default Card
