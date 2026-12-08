import { useRef, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { FORM, HOW_TO_APPLY, URGENCY } from '@constants/content'
import { PRICE_DISPLAY } from '@constants/display'
import { PHONE_COUNTRIES } from '@constants/phoneCountries'
import { SlotAvailability } from './SlotAvailability'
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
    <section
      id="registration-form"
      className="register section on-dark"
      aria-labelledby="registration-title"
      tabIndex={-1}
    >
      <div className="event-wrap register-grid">
        <header className="register-aside">
          <p className="register-season">{seasonTitle}</p>
          <p className="register-lead">{FORM.heading}</p>
          <h2 id="registration-title" className="section-title">
            {eventTitle.replace(/"/g, '')}
          </h2>
          <div className="register-meta">
            <p className="register-fee">Participation fee <strong>{PRICE_DISPLAY.short}</strong></p>
            <p className="register-slots"><SlotAvailability text={URGENCY.slotsMessage} /></p>
          </div>
        </header>

        <div className="register-card">
          <h3 className="register-card-title" id="registration-form-heading">Registration form</h3>
          <p className="register-card-note" id="registration-field-note">All fields are required.</p>
          <p id="registration-status" className="registration-status" role="status">
            {validated
              ? 'Your details passed validation. Online registration is currently unavailable.'
              : 'Online registration is currently unavailable.'}
          </p>
          <form
            ref={formRef}
            className="registration-form"
            aria-labelledby="registration-form-heading"
            aria-describedby="registration-field-note registration-status"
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
            </div>
          </form>
        </div>

        <ol className="register-next" role="list" start={2} aria-label="What happens next">
          {HOW_TO_APPLY.steps.slice(1).map(({ step, text }) => (
            <li key={step}><span>{step.replace(':', '')}</span>{text}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}
