'use client'

import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from '@heroui/react'
import { toast, ToastContentProps } from 'react-toastify' // For notifications
import emailjs from '@emailjs/browser'
import { FormEvent, ReactNode, useState } from 'react'
import { useTheme } from 'next-themes'
import { useLocaleContext } from 'providers/LocaleContextProvider'
import { siteConfig } from 'site/siteConfig'

type ContactFormProps = object

type UserInput = {
  firstName: string
  lastName: string
  email: string
  message: string
}

const emptyInput: UserInput = { firstName: '', lastName: '', email: '', message: '' }

// Shared field look (DESIGN.md): dark/light primary scale, fuchsia focus ring.
const labelClassName = 'text-sm text-primary-50'
const fieldClassName =
  'rounded-xl border-1 border-primary-600 bg-primary-900 text-primary-50 focus:border-transparent focus:ring-1 focus:ring-accent'
// Phones: 44px touch target and 16px text (iOS Safari zooms into a focused field
// whose text is smaller). From sm, the compact desktop look.
const inputClassName = `${fieldClassName} h-11 text-base sm:h-8 sm:text-sm`
const errorClassName = 'text-sm text-error'
// react-toastify sets its own system font in unlayered CSS, which beats utilities: `!`.
const toastClassName =
  'shadow-lg text-inherit [font-family:inherit]! rounded-lg flex items-center bg-primary-900 max-w-[96vw]'

const emailAddress = siteConfig.links.email.replace('mailto:', '')

// Field hidden from people (screen, keyboard, screen readers) that form-filling bots fill.
const HONEYPOT = 'website'
// localStorage key of EmailJS's one-message-per-minute limit.
const RATE_LIMIT_ID = 'contact'

const CustomToast = ({ data }: ToastContentProps<ReactNode>) => {
  return (
    <div className='flex flex-col pl-8 text-primary-300'>
      <p className={`text-sm`}>{data}</p>
    </div>
  )
}

const ContactForm = ({}: ContactFormProps) => {
  const { theme } = useTheme()
  const [userInput, setUserInput] = useState<UserInput>(emptyInput)
  const { dictionary } = useLocaleContext()
  const [isDisabled, setIsDisabled] = useState<boolean>(false)
  const { contactForm, a11y } = dictionary

  // v3 TextField hands the new value (not an event) to onChange.
  const setField = (name: keyof UserInput) => (value: string) =>
    setUserInput((current) => ({ ...current, [name]: value }))

  const showSuccess = () => {
    toast.success(CustomToast, {
      theme: theme,
      closeButton: true,
      autoClose: 4000,
      data: contactForm.successMessage,
      className: toastClassName,
    })
    setUserInput(emptyInput)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Honeypot filled = bot: fake a success so it doesn't retry, send nothing.
    if (new FormData(e.currentTarget).get(HONEYPOT)) {
      showSuccess()
      return
    }

    setIsDisabled(true)

    const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!
    const userID = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!

    try {
      // Client-side guards only (a direct API call bypasses them): no headless
      // browsers, one message per minute per browser (localStorage).
      const res = await emailjs.send(serviceID, templateID, userInput, {
        publicKey: userID,
        blockHeadless: true,
        limitRate: { id: RATE_LIMIT_ID, throttle: 60_000 },
      })
      if (res.status === 200) showSuccess()
    } catch (error) {
      // The SDK stores the send time before sending: a failed send (network, EmailJS)
      // must not block the retry for a minute. 429 = the limit itself, keep it.
      const rateLimited = (error as { status?: number } | null)?.status === 429
      if (!rateLimited) localStorage.removeItem(RATE_LIMIT_ID)
      // Stays until closed, with the address as a way out: the typed message is
      // kept, and the visitor can copy it into an e-mail.
      toast.error(CustomToast, {
        theme: theme,
        closeButton: true,
        autoClose: false,
        data: (
          <>
            {rateLimited ? contactForm.rateLimitMessage : contactForm.errorMessage}{' '}
            {contactForm.errorFallback}{' '}
            <a className='text-brand underline' href={siteConfig.links.email}>
              {emailAddress}
            </a>
          </>
        ),
        className: toastClassName,
      })
    } finally {
      setIsDisabled(false)
    }
  }

  return (
    <div className='flex w-full max-w-md flex-col items-start'>
      {/* h1: the form is the main content of /contact (its only usage). */}
      <h1 className='mb-4 text-2xl font-semibold'>{contactForm.title}</h1>
      <Form
        id='contact-form'
        className='flex w-full max-w-md flex-col gap-4'
        onReset={() => setUserInput(emptyInput)}
        onSubmit={handleSubmit}>
        <div aria-hidden className='absolute left-[-9999px] size-px overflow-hidden'>
          <input type='text' name={HONEYPOT} tabIndex={-1} autoComplete='off' />
        </div>
        <div className='flex w-full flex-col gap-4 sm:flex-row'>
          <TextField
            isRequired
            isDisabled={isDisabled}
            className='flex flex-1 flex-col gap-1'
            name='firstName'
            autoComplete='given-name'
            maxLength={100}
            value={userInput.firstName}
            onChange={setField('firstName')}>
            <Label className={labelClassName}>{contactForm.firstNameLabel}</Label>
            <Input className={inputClassName} />
            <FieldError className={errorClassName}>
              {contactForm.firstNameError}
            </FieldError>
          </TextField>
          <TextField
            isRequired
            isDisabled={isDisabled}
            className='flex flex-1 flex-col gap-1'
            name='lastName'
            autoComplete='family-name'
            maxLength={100}
            value={userInput.lastName}
            onChange={setField('lastName')}>
            <Label className={labelClassName}>{contactForm.lastNameLabel}</Label>
            <Input className={inputClassName} />
            <FieldError className={errorClassName}>
              {contactForm.lastNameError}
            </FieldError>
          </TextField>
        </div>
        <TextField
          isRequired
          isDisabled={isDisabled}
          className='flex w-full flex-col gap-1'
          name='email'
          type='email'
          autoComplete='email'
          maxLength={254}
          value={userInput.email}
          onChange={setField('email')}>
          <Label className={labelClassName}>{contactForm.emailLabel}</Label>
          <Input className={inputClassName} />
          <FieldError className={errorClassName}>
            {contactForm.emailError}
          </FieldError>
        </TextField>
        <TextField
          isRequired
          isDisabled={isDisabled}
          className='flex w-full flex-col gap-1'
          name='message'
          // EmailJS caps a request at 50 KB; well under it.
          maxLength={5000}
          value={userInput.message}
          onChange={setField('message')}>
          <Label className={labelClassName}>{contactForm.messageLabel}</Label>
          <TextArea
            rows={4}
            className={`${fieldClassName} max-h-40 resize-y text-base sm:text-sm`}
          />
          <FieldError className={errorClassName}>
            {contactForm.messageError}
          </FieldError>
        </TextField>
        {/* Right-aligned pair, Send at the far right. flex-row-reverse keeps Send first
            in the DOM, so Tab reaches it before Reset. */}
        <div className='flex w-full flex-row-reverse items-center gap-2'>
          <Button
            className='rounded-full bg-primary-50 text-primary-900'
            isPending={isDisabled}
            isDisabled={isDisabled}
            type='submit'>
            {contactForm.submitButton}
          </Button>
          {/* Destructive and rarely wanted: a quiet text button. */}
          <Button
            className='rounded-full text-primary-300'
            isDisabled={isDisabled}
            type='reset'
            variant='ghost'>
            {contactForm.resetButton}
          </Button>
        </div>
      </Form>
      {/* Another way in, for who would rather write from their own mailbox or LinkedIn. */}
      <p className='mt-6 w-full border-t border-primary-800 pt-4 text-sm text-primary-300'>
        {contactForm.otherChannels}{' '}
        <a className='text-brand hover:underline' href={siteConfig.links.email}>
          {contactForm.emailLabel}
        </a>
        {' · '}
        <a
          className='text-brand hover:underline'
          href={siteConfig.links.linkedin}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={a11y.linkedin}>
          LinkedIn
        </a>
      </p>
    </div>
  )
}

export default ContactForm
