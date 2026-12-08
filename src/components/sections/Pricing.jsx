import { ArrowRight, Maximize2 } from 'lucide-react'
import { SUMMARY } from '@constants/content'
import { PRICE_DISPLAY } from '@constants/display'
import { sentenceCase } from '@utils'
import { EnrollmentCountdown } from './EnrollmentCountdown'
import { SlotAvailability } from './SlotAvailability'

const confirmedDeadline = import.meta.env.VITE_ENROLLMENT_DEADLINE?.trim()

export function Pricing({ onViewOriginalValue }) {
  return (
    <div id="pricing" className="price-panel on-dark" tabIndex={-1} aria-labelledby="price-title">
      <h3 id="price-title" className="price-label">Your participation fee</h3>
      <p className="price-amount">
        <strong>{PRICE_DISPLAY.amount}</strong>
        <span>{PRICE_DISPLAY.tax}</span>
      </p>

      <button type="button" className="price-original" onClick={onViewOriginalValue}>
        {SUMMARY.totalValueLabel}{' '}<del>{PRICE_DISPLAY.totalValue}</del>
        <Maximize2 size={13} aria-hidden="true" />
        <span className="sr-only"> View original value graphic</span>
      </button>

      <p className="price-slots"><SlotAvailability text={sentenceCase(SUMMARY.slotsUrgency)} /></p>

      <a className="event-button event-button-light price-cta" href="#registration-form">
        {SUMMARY.ctaButton}
        <ArrowRight size={16} aria-hidden="true" />
      </a>
      <p className="price-note">{SUMMARY.urgencyNote}</p>

      {/* Only a confirmed deadline is shown. Set VITE_ENROLLMENT_DEADLINE once approved. */}
      {confirmedDeadline && <EnrollmentCountdown configuredDeadline={confirmedDeadline} />}
    </div>
  )
}
