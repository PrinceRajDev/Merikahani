import { ArrowRight, Maximize2 } from 'lucide-react'
import { SUMMARY } from '@constants/content'
import { EnrollmentCountdown } from './EnrollmentCountdown'
import { SlotAvailability } from './SlotAvailability'

const desktopAmountEnd = SUMMARY.price.indexOf(' +GST')
const amount = SUMMARY.price.slice(0, desktopAmountEnd)
const desktopSuffix = SUMMARY.price.slice(desktopAmountEnd + 1)
const mobileSuffix = SUMMARY.mobilePrice.slice(amount.length + 1)

export function Pricing({ onViewOriginalValue }) {
  return (
    <>
      <div id="pricing" className="summary-price-layout" tabIndex={-1}>
        <button type="button" className="summary-price-original" onClick={onViewOriginalValue}>
          {SUMMARY.totalValueLabel}{' '}<del>{SUMMARY.totalValueCrossed}</del>
          <Maximize2 size={13} aria-hidden="true" />
          <span className="sr-only"> View original value graphic</span>
        </button>
        <p className="summary-price">
          <strong>{amount}</strong>{' '}
          <span className="summary-desktop-price">{desktopSuffix}</span>
          <span className="summary-mobile-price">{mobileSuffix}</span>
        </p>
        <p className="summary-slots"><SlotAvailability text={SUMMARY.slotsUrgency} /></p>
        <a className="event-button event-button-primary summary-participate" href="#registration-form">
          {SUMMARY.ctaButton}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
        <p className="summary-urgency-note">{SUMMARY.urgencyNote}</p>
      </div>
      <EnrollmentCountdown
        visitorDurationMs={5 * 24 * 60 * 60 * 1000}
        visitorStorageKey="mkmk-season-12-enrollment-deadline"
        visitorMessage="Five days from your first visit in this browser."
      />
    </>
  )
}
