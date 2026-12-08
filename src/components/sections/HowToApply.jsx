import { ArrowRight } from 'lucide-react'
import { Section } from '@components/layout'
import { LOGOS } from '@constants/assets'
import { CTAS, HOW_TO_APPLY, META, URGENCY } from '@constants/content'
import { AuthorInvitation } from './AuthorInvitation'
import { SlotAvailability } from './SlotAvailability'
import './HowToApply.css'

const [opening, buttonLabel, closing] = HOW_TO_APPLY.steps[0].text.split('"')

export function HowToApply() {

  return (
    <Section
      id="how-to-apply"
      bg="navy"
      spacing="none"
      className="author-application"
      aria-labelledby="author-invitation-title"
      tabIndex={-1}
    >
      <div className="event-wrap">
        <AuthorInvitation />

        <div className="author-application-process">
          <h3>{HOW_TO_APPLY.heading}</h3>
          <ol className="author-application-steps" role="list">
            {HOW_TO_APPLY.steps.map(({ step, text }, index) => (
              <li key={step}>
                <span className="author-application-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <p>
                  <span className="sr-only">{step} </span>
                  {index === 0 ? <>{opening}<strong>&quot;{buttonLabel}&quot;</strong>{closing}</> : text}
                </p>
              </li>
            ))}
          </ol>

          <div className="author-application-action">
            <div className="author-application-note">
              <img src={LOGOS.mkmkLogo} width="1280" height="519" alt="मेरी किताब मेरी कहानी" loading="lazy" decoding="async" />
              <p className="current-season">{META.season}</p>
              <p><SlotAvailability text={URGENCY.slotsMessage} /></p>
            </div>
            <a className="event-button event-button-primary" href="#registration-form">
              {CTAS.primary}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}

