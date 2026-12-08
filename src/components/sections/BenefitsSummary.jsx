import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import { BENEFITS } from '@constants/assets'
import { SUMMARY } from '@constants/content'
import { displayCase } from '@utils'
import { Pricing } from './Pricing'
import './BenefitsSummary.css'

// 'BENEFIT #1: Personal Author Interview (Rs.10,000 Value)' → number, name, value
const lines = SUMMARY.benefitLines.map((line) => {
  const [, number, name, value] = line.match(/^BENEFIT (#\d+)\s*:\s*(.+?)\s*\((.+)\)$/)
  return { line, number, name, value }
})

export function BenefitsSummary() {
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const [artwork, setArtwork] = useState(null)

  function openArtwork(src, alt, opener) {
    openerRef.current = opener
    setArtwork({ src, alt })
    dialogRef.current.showModal()
  }

  function closeArtwork() {
    setArtwork(null)
    openerRef.current?.focus()
  }

  return (
    <section id="benefits-summary" data-nav="#pricing" className="summary section" aria-labelledby="summary-title">
      <div className="event-wrap summary-grid">
        <header className="summary-head">
          <p className="summary-intro">{SUMMARY.scrollHook}</p>
          <h2 id="summary-title" className="section-title">{displayCase(SUMMARY.heading)}</h2>
          <p className="section-lede">{SUMMARY.subheading}</p>
        </header>

        <aside className="summary-aside" aria-label="Price and participation">
          <Pricing onViewOriginalValue={(event) => openArtwork(
            BENEFITS.momentoPhoto,
            SUMMARY.totalValueLabel + ' ' + SUMMARY.totalValueCrossed,
            event.currentTarget,
          )} />
        </aside>

        <ul className="summary-list" role="list">
          {lines.map(({ line, number, name, value }) => (
            <li key={line}>
              <span className="summary-name">
                <span className="summary-number">Benefit {number}</span>
                {name}
              </span>
              <span className="summary-value">{value}</span>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialogRef} className="summary-artwork-dialog" aria-label="Original value graphic" onClose={closeArtwork}>
        <button
          className="summary-dialog-close"
          type="button"
          aria-label="Close enlarged image"
          onClick={() => dialogRef.current.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
        {artwork && <img src={artwork.src} alt={artwork.alt} />}
      </dialog>
    </section>
  )
}
