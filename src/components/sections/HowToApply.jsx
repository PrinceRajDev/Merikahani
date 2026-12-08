import { ArrowRight } from 'lucide-react'
import { CTAS, HOW_TO_APPLY, META, URGENCY } from '@constants/content'
import { sentenceCase } from '@utils'
import { SlotAvailability } from './SlotAvailability'
import './HowToApply.css'

const [opening, buttonLabel, closing] = HOW_TO_APPLY.steps[0].text.split('"')

const stepHeadings = ['Click the participation button', 'Fill in the application form']

export function HowToApply() {
  return (
    <section id="how-to-apply" className="apply section" aria-labelledby="apply-title" tabIndex={-1}>
      <div className="event-wrap apply-grid">
        <header className="apply-head">
          <p className="apply-invitation">{HOW_TO_APPLY.eyebrow}</p>
          <h2 id="apply-title" className="section-title">{HOW_TO_APPLY.heading}</h2>
          <p className="apply-meta">
            <span className="apply-season">{META.season.replace(' - ', ' ')}</span>
            <span><SlotAvailability text={URGENCY.slotsMessage} /></span>
          </p>
        </header>

        <div className="apply-process">
          <ol className="apply-steps" role="list">
            {HOW_TO_APPLY.steps.map(({ step, text }, index) => (
              <li key={step}>
                <p className="apply-step-number">{step.replace(':', '')}</p>
                <div className="apply-step-copy">
                  <h3>{stepHeadings[index] ?? sentenceCase(text)}</h3>
                  {stepHeadings[index] && (
                    <p className="apply-step-text">
                      {index === 0 ? <>{opening}<strong>&ldquo;{buttonLabel}&rdquo;</strong>{closing}</> : text}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="apply-action">
            <a className="event-button event-button-primary" href="#registration-form">
              {CTAS.primary}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
