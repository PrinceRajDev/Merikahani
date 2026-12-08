import { useRef, useState } from 'react'
import { ArrowRight, Check, Play, RotateCw } from 'lucide-react'
import { CTAS, HERO as HERO_CONTENT, META, URGENCY } from '@constants/content'
import { VIDEOS } from '@constants/assets'
import { SlotAvailability } from './SlotAvailability'
import './MkmkIntro.css'

// The three author problems above, answered in one line each.
// Details follow in the Transformation and Benefits sections.
const answers = [
  'Visibility for your book',
  'A one-on-one author interview',
  'Promotion of your book and its Amazon link',
]

export function MkmkIntro() {
  const videoRef = useRef(null)
  const playRef = useRef(null)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [mediaError, setMediaError] = useState(false)

  function handlePlay() {
    if (document.activeElement === playRef.current) videoRef.current.focus()
    setHasPlayed(true)
  }

  function showMediaError() {
    setMediaError(true)
    setHasPlayed(false)
  }

  function playPromo() {
    const video = videoRef.current
    if (mediaError) {
      setMediaError(false)
      video.load()
    }
    video.play().catch((error) => {
      if (error.name !== 'AbortError') showMediaError()
    })
  }

  return (
    <section id="about-mkmk" className="solution" aria-labelledby="solution-title" tabIndex={-1}>
      <div className="event-wrap solution-grid">
        <div className="solution-copy">
          <header className="solution-edition">
            <p className="solution-season">{META.season.replace(' - ', ' ')}</p>
            <h2 id="solution-title" className="solution-name" lang="hi">{META.eventName}</h2>
            <p className="solution-tagline">{META.tagline}</p>
            <p className="solution-subtitle" lang="hi">{META.subTagline}</p>
          </header>

          <h3 className="solution-question">{HERO_CONTENT.headline}</h3>
          <p className="solution-lead">{HERO_CONTENT.subheadline}</p>
          <p className="solution-description">{HERO_CONTENT.description}</p>

          <ul className="solution-answers" role="list" aria-label="What Meri Kitab Meri Kahani gives your book">
            {answers.map((answer) => (
              <li key={answer}>
                <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                {answer}
              </li>
            ))}
          </ul>

          <div className="event-actions solution-actions">
            <a className="event-button event-button-primary" href="#registration-form">
              {CTAS.primary}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <p className="solution-slots"><SlotAvailability text={URGENCY.slotsMessage} /></p>
          </div>
        </div>

        <figure className="solution-film">
          <figcaption>
            <div>
              <span className="solution-film-label">Previous season</span>
              <span className="solution-film-title">Season 11 promo video</span>
            </div>
            {!hasPlayed && (
              <button
                ref={playRef}
                type="button"
                className="solution-play"
                onClick={playPromo}
                aria-controls="mkmk-previous-promo"
                aria-label={mediaError ? 'Retry Season 11 promotional video' : 'Play Season 11 promotional video'}
              >
                {mediaError ? <RotateCw size={16} aria-hidden="true" /> : <Play size={16} fill="currentColor" aria-hidden="true" />}
                {mediaError ? 'Retry' : 'Play promo'}
              </button>
            )}
            {mediaError && <span role="status" className="solution-film-error">The video couldn&rsquo;t load. Try again.</span>}
          </figcaption>
          <div className="solution-film-frame">
            <video
              id="mkmk-previous-promo"
              ref={videoRef}
              src={VIDEOS.mainPromo}
              poster={VIDEOS.posterMainPromo}
              controls={hasPlayed}
              playsInline
              preload="none"
              onPlay={handlePlay}
              onError={showMediaError}
              aria-label="Meri Kitab Meri Kahani Season 11 promotional video"
              tabIndex={hasPlayed ? 0 : -1}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </figure>
      </div>
    </section>
  )
}
