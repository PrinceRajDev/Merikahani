import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Play, RotateCw } from 'lucide-react'
import { HERO as HERO_CONTENT, META, CTAS, URGENCY } from '@constants/content'
import { VIDEOS } from '@constants/assets'
import { SlotAvailability } from './SlotAvailability'

const [headlineLead, headlineAccent] = HERO_CONTENT.headline.split(/ (?=Aspiring)/)

export function Hero() {
  const videoRef = useRef(null)
  const playRef = useRef(null)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [mediaError, setMediaError] = useState(false)

  function handlePlay() {
    if (document.activeElement === playRef.current) videoRef.current.focus()
    setHasPlayed(true)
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

  function showMediaError() {
    setMediaError(true)
    setHasPlayed(false)
  }

  return (
    <section id="hero" className="event-hero" aria-labelledby="event-headline" tabIndex={-1}>
      <div className="event-hero-light" aria-hidden="true" />
      <div className="event-wrap event-hero-grid">
        <div className="event-hero-copy">
          <p className="event-season current-season">{META.season}</p>
          <div className="event-hero-identity">
            <h1 id="event-headline" lang="hi">{META.eventName}</h1>
            <p className="event-tagline">{META.tagline}</p>
            <p className="event-subtagline" lang="hi">{META.subTagline}</p>
          </div>
          <h2 className="event-headline">
            <span>{headlineLead}</span>{' '}
            <em>{headlineAccent}</em>
          </h2>
          <p className="event-subheadline">{HERO_CONTENT.subheadline}</p>
          <p className="event-description">{HERO_CONTENT.description}</p>

          <div className="event-actions">
            <a className="event-button event-button-primary" href="#registration-form">
              {CTAS.primary}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="event-secondary" href="#benefits">
              {HERO_CONTENT.sectionCta}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="event-film">
          <div className="event-film-frame">
            <video
              ref={videoRef}
              src={VIDEOS.mainPromo}
              poster={VIDEOS.posterMainPromo}
              controls={hasPlayed}
              playsInline
              preload="none"
              onPlay={handlePlay}
              onError={showMediaError}
              aria-label="Meri Kitab Meri Kahani promotional video"
              tabIndex={hasPlayed ? 0 : -1}
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <figcaption className="event-film-caption">
            {!hasPlayed && (
              <button
                ref={playRef}
                type="button"
                className="event-play-button event-film-play"
                onClick={playPromo}
                aria-label={mediaError ? 'Retry promotional video' : 'Play promotional video'}
              >
                {mediaError ? <RotateCw size={18} aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
              </button>
            )}
            <span className="event-slots">
              <span><SlotAvailability text={URGENCY.slotsMessage} /></span>
            </span>
          </figcaption>
          {mediaError && <p className="event-film-error" role="status">The promotional video couldn’t load.</p>}
        </figure>
      </div>
    </section>
  )
}

