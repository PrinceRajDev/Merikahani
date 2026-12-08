import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SEASONS } from '@constants/assets'
import { BENEFITS, META } from '@constants/content'
import { sentenceCase } from '@utils'
import './HostFeature.css'

const hostBenefit = BENEFITS.find(({ id }) => id === 'benefit-4')
const interviewUrl = 'https://www.youtube.com/watch?v=pzLHnvYKJwQ'

const awardPhotos = [
  { src: SEASONS.recentPromo1, alt: 'Shalini Soni receiving a plaque on stage' },
  { src: SEASONS.recentPromo3, alt: 'Shalini Soni receiving a framed award at a ceremony' },
]

export function HostFeature() {
  return (
    <section id="about-host" className="host section" aria-labelledby="host-title" tabIndex={-1}>
      <div className="event-wrap host-grid">
        <header className="host-identity">
          <p className="host-role">{META.hostTitle}</p>
          <h2 id="host-title" className="section-title">{META.host}</h2>
        </header>

        <figure className="host-portrait">
          <img
            src={SEASONS.recentPromo2}
            width="500"
            height="500"
            alt="Shalini Soni with a trophy and an award plaque"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="host-copy">
          <p className="host-statement">{sentenceCase(hostBenefit.title)}.</p>
          <p className="host-description">{hostBenefit.description}</p>

          <a className="host-proof" href={interviewUrl} target="_blank" rel="noopener noreferrer">
            <span>
              <span className="host-proof-label">Watch a previous interview</span>
              <span className="host-proof-title">Rajendra Bisaria on <cite>Spark Your Happiness</cite></span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only"> on YouTube (opens in a new tab)</span>
          </a>

          <a className="event-link" href="#benefit-1">
            About the personal author interview
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="host-awards">
          {awardPhotos.map(({ src, alt }) => (
            <img key={src} src={src} width="500" height="500" alt={alt} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
    </section>
  )
}
