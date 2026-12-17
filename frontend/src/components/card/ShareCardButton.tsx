'use client'

import { Button } from '@heroui/react'
import { useTheme } from 'next-themes'
import { toast } from 'react-toastify'
import { siteConfig } from 'site/siteConfig'
import { useLocaleContext } from 'providers/LocaleContextProvider'

// Locale-less on purpose: whoever opens it gets the card in their own language (proxy).
const cardUrl = `${siteConfig.url}/card`

// react-toastify sets its own system font in unlayered CSS, which beats utilities: `!`.
// Same look as the contact form's notifications.
const toastClassName =
  'shadow-lg text-inherit [font-family:inherit]! rounded-lg flex items-center bg-primary-900 max-w-[96vw]'

// The system share sheet (Messages, WhatsApp, mail, AirDrop…) where the browser has one,
// i.e. on phones; elsewhere the link is copied, with a notification.
const ShareCardButton = () => {
  const { theme } = useTheme()
  const { card } = useLocaleContext().dictionary

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: card.shareTitle, url: cardUrl })
      } catch {
        // Closed by the visitor (AbortError): nothing to report.
      }
      return
    }
    try {
      await navigator.clipboard.writeText(cardUrl)
      toast.success(card.linkCopied, {
        theme,
        autoClose: 3000,
        className: toastClassName,
      })
    } catch {
      // Clipboard refused (permissions): the URL stays visible under the QR code.
    }
  }

  return (
    <Button
      variant='secondary'
      className='h-11 w-full rounded-full bg-primary-600 text-base text-primary-100 dark:bg-primary-800'
      onPress={share}>
      {card.share}
    </Button>
  )
}

export default ShareCardButton
