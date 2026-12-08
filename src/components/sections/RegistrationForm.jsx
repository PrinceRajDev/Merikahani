import { useRef, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Section } from '@components/layout'
import { VIDEOS } from '@constants/assets'
import { FORM } from '@constants/content'
import { PHONE_COUNTRIES } from '@constants/phoneCountries'
import './RegistrationForm.css'

const initialValues = Object.fromEntries(FORM.fields.map(({ name }) => [name, '']))
const autoComplete = { first_name: 'given-name', email: 'email', phone_number: 'tel-national' }
const [eventTitle, seasonTitle] = FORM.subheading.split(' - ')

function getRegistrationErrors(values, country) {
  const errors = {}

  for (const { name, required } of FORM.fields) {
    if (required && !values[name].trim()) {
      errors[name] = {
        first_name: 'Enter your first name.',
        email: 'Enter your email address.',
        phone_number: 'Enter your phone number.',
        are_you_a_published_author: 'Answer whether you are a published author.',
      }[name]
    }
  }

  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!errors.phone_number) {
    const [, , code] = PHONE_COUNTRIES.find(([iso]) => iso === country)
    const entered = values.phone_number.trim().replace(/[\s().-]/g, '')
    const international = entered.startsWith('+') ? entered : code + entered
    if (entered.startsWith('+') && !entered.startsWith(code)) {
      errors.phone_number = 'Use the selected country code or choose the matching country.'
    } else if (!/^\+[1-9]\d{6,14}$/.test(international) || international.length <= code.length) {
      errors.phone_number = 'Enter a valid phone number, including the area code if needed.'
    }
  }

  return errors
}

function RegistrationField({ field, value, error, country, onChange, onCountryChange }) {
  const { name, type, placeholder, required } = field
  const id = 'registration-' + name
  const errorId = id + '-error'
  const input = (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      required={required}
      autoComplete={autoComplete[name]}
      value={value}
      onChange={onChange}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
    />
  )

  return (
    <div className={'registration-field' + (type === 'tel' ? ' registration-field-phone' : '')}>
      <label htmlFor={id}>{placeholder}</label>
      {type === 'tel' ? (
        <div className="registration-phone">
          <div className="registration-country">
            <label className="sr-only" htmlFor="registration-country">Country code</label>
            <select id="registration-country" value={country} onChange={onCountryChange}>
              {PHONE_COUNTRIES.map(([iso, label, dial]) => (
                <option value={iso} key={iso}>{label} ({dial})</option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          {input}
        </div>
      ) : input}
      {error && <p id={errorId} className="registration-error">{error}</p>}
    </div>
  )
}

export function RegistrationForm() {
  const formRef = useRef(null)
  const [values, setValues] = useState(initialValues)
  const [country, setCountry] = useState(FORM.phoneDefaultCountry)
  const [attempted, setAttempted] = useState(false)
  const [validated, setValidated] = useState(false)
  const errors = attempted ? getRegistrationErrors(values, country) : {}

  function changeField(event) {
    const { name, value } = event.currentTarget
    setValues(current => ({ ...current, [name]: value }))
    setValidated(false)
  }

  function changeCountry(event) {
    setCountry(event.currentTarget.value)
    setValidated(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setAttempted(true)

    const issues = getRegistrationErrors(values, country)
    const firstInvalid = FORM.fields.find(({ name }) => issues[name])
    if (firstInvalid) {
      requestAnimationFrame(() => formRef.current?.elements.namedItem(firstInvalid.name)?.focus())
      return
    }

    setValidated(true)
  }

  return (
    <Section
      id="registration-form"
      bg="navy"
      spacing="none"
      className="event-registration"
      aria-labelledby="registration-title"
      tabIndex={-1}
    >
      <div className="event-wrap registration-layout">
        <header className="registration-heading">
          <p className="registration-lead">{FORM.heading}</p>
          <h2 id="registration-title">{eventTitle}<span className="sr-only">{' - '}</span><em className="current-season">{seasonTitle}</em></h2>
        </header>

        <div className="registration-body">
          <h3 className="registration-intro" id="registration-form-heading">Registration form</h3>
          <form
            ref={formRef}
            className="registration-form"
            aria-labelledby="registration-form-heading"
            aria-describedby="registration-status"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="registration-fields">
              {FORM.fields.map(field => (
                <RegistrationField
                  key={field.name}
                  field={field}
                  value={values[field.name]}
                  error={errors[field.name]}
                  country={country}
                  onChange={changeField}
                  onCountryChange={changeCountry}
                />
              ))}
            </div>
            <div className="registration-actions">
              <button className="event-button event-button-primary" type="submit">
                {FORM.submitButton}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <p id="registration-status" role="status">
                {validated
                  ? 'Your details passed validation. Online registration is currently unavailable.'
                  : 'Online registration is currently unavailable.'}
              </p>
            </div>
          </form>

        </div>

        <img
          className="registration-poster"
          src={VIDEOS.posterMainPromo}
          width="1500"
          height="1000"
          alt="Original Meri Kitab Meri Kahani Season 11 promotional poster"
          loading="lazy"
          decoding="async"
        />
      </div>
    </Section>
  )
}

