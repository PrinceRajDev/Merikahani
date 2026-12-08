import { ArrowRight } from 'lucide-react'
import { Section } from '@components/layout'
import { SEASONS } from '@constants/assets'
import { META } from '@constants/content'
import './HostFeature.css'

export function HostFeature() {
  return (
    <Section id="about-host" bg="navy" spacing="none" className="event-host-feature" aria-labelledby="event-host-title" tabIndex={-1}>
      <div className="event-wrap event-host-layout">
        <img
          src={SEASONS.recentPromo1}
          width="500"
          height="500"
          alt="Shalini Soni receiving a plaque on stage"
          loading="lazy"
          decoding="async"
        />
        <div className="event-host-copy">
          <p className="event-host-credit">{META.hostTitle}</p>
          <h2 id="event-host-title">{META.host}</h2>
          <a className="event-secondary" href="#benefit-1">
            Personal Author Interview
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  )
}
