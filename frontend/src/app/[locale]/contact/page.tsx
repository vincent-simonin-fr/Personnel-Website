import ContactForm from 'components/contact/ContactForm'
import ContactBackdrop from 'components/contact/ContactBackdrop'

const Contact = () => {
  return (
    // flex-1: fills <main> between header and footer, so the page is one screen with the
    // footer in view and nothing to scroll. The card stays in the flow: on a screen too
    // short for it the page grows instead of the card overflowing under the header.
    <div className='relative flex w-full flex-1 items-center justify-center px-4 py-8 md:justify-end md:pr-32'>
      {/* Fills this box behind the card: pointer events reach it (cursor ball) except on the card. */}
      <ContactBackdrop />
      <div className='relative w-full max-w-md rounded-3xl border border-primary-800 bg-background/70 p-6 text-primary-50 shadow-2xl backdrop-blur-xl md:w-1/2'>
        <ContactForm />
      </div>
    </div>
  )
}

export default Contact
