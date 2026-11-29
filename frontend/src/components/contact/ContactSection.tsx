import { cn } from '@heroui/styles'
import KeyframeCssOnView from 'components/ui/animations/KeyframeCssOnView'
import ContactBackdrop from './ContactBackdrop'
import ContactCta from './ContactCta'

type ContactSectionProps = {
  title: string
  text: string
  button: string
  href: string
  className?: string
}

// Page ending shared by home and /projects: the contact card over the metaballs, with the
// showAndHideOnView scroll transition. Call to action only: the form lives on /contact.
const ContactSection = ({
  title,
  text,
  button,
  href,
  className,
}: ContactSectionProps) => (
  <KeyframeCssOnView cssClass={cn('showAndHideOnView px-4 md:px-16', className)}>
    <div className='relative h-[calc(100vh-136px)] w-full'>
      <ContactBackdrop />
    </div>
    {/* Pointer events reach the backdrop (cursor ball), except on the card. */}
    <div className='pointer-events-none absolute inset-0 flex items-center justify-center px-4 md:justify-end md:pr-32'>
      <ContactCta
        className='pointer-events-auto md:w-1/2'
        title={title}
        text={text}
        button={button}
        href={href}
      />
    </div>
  </KeyframeCssOnView>
)

export default ContactSection
