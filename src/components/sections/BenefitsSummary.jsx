import { useRef, useState } from 'react'
import { Check, Maximize2, X } from 'lucide-react'
import { Section } from '@components/layout'
import { BENEFITS, SEASONS, VIDEOS } from '@constants/assets'
import { SUMMARY } from '@constants/content'
import { Pricing } from './Pricing'
import './BenefitsSummary.css'

const [headingLead, headingAccent] = SUMMARY.heading.split(/ (?=YOU GET TODAY$)/)

export function BenefitsSummary() {
  const posterRef = useRef(null)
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
    <Section
      id="benefits-summary"
      bg="navy"
      spacing="none"
      className="benefits-summary"
      aria-labelledby="summary-title"
    >
      <div className="event-wrap">
        <div>
          <header className="summary-opening">
            <p>{SUMMARY.scrollHook}</p>
            <h2 id="summary-title">{headingLead}{' '}<em>{headingAccent}</em></h2>
            <p>{SUMMARY.subheading}</p>
          </header>

          <div className="summary-spread">
            <button
              className="summary-poster"
              type="button"
              aria-label="Enlarge the original event poster"
              onClick={event => openArtwork(posterRef.current.currentSrc, posterRef.current.alt, event.currentTarget)}
            >
              <picture>
                <source media="(max-width: 800px)" srcSet={SEASONS.season10} width="1080" height="1080" />
                <img
                  ref={posterRef}
                  src={VIDEOS.posterMainPromo}
                  width="1500"
                  height="1000"
                  alt="Original Meri Kitab Meri Kahani event poster"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <span className="summary-poster-zoom" aria-hidden="true"><Maximize2 size={16} /></span>
            </button>

            <ul className="summary-benefits-list" role="list">
              {SUMMARY.benefitLines.map(line => {
                const split = line.lastIndexOf(' (')
                const benefit = line.slice(0, split)
                const value = line.slice(split + 1)
                return (
                  <li key={line}>
                    <Check size={16} aria-hidden="true" />
                    <span className="summary-benefit-name">{benefit}{' '}</span>
                    <span className="summary-benefit-value">{value}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <Pricing onViewOriginalValue={event => openArtwork(
          BENEFITS.momentoPhoto,
          SUMMARY.totalValueLabel + ' ' + SUMMARY.totalValueCrossed,
          event.currentTarget,
        )} />
      </div>

      <dialog ref={dialogRef} className="summary-artwork-dialog" aria-label="Original event artwork" onClose={closeArtwork}>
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
    </Section>
  )
}

