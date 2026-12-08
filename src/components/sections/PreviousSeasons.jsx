import { useRef, useState } from 'react'
import { Play, RotateCw } from 'lucide-react'
import { VIDEOS } from '@constants/assets'
import { PREVIOUS_SEASONS } from '@constants/content'
import './PreviousSeasons.css'

function SeasonVideo({ label, videoKey, onStart }) {
  const videoRef = useRef(null)
  const playRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  function showError() {
    setFailed(true)
    setStarted(false)
  }

  function play() {
    const video = videoRef.current
    if (failed) {
      setFailed(false)
      video.load()
    }
    video.play().catch((error) => {
      if (error.name !== 'AbortError') showError()
    })
  }

  function handlePlay(event) {
    const video = event.currentTarget
    onStart(video)
    if (document.activeElement === playRef.current) video.focus()
    setStarted(true)
  }

  return (
    <figure className="season-video">
      <div className="season-video-frame">
        <video
          ref={videoRef}
          src={VIDEOS[videoKey]}
          poster={`${import.meta.env.BASE_URL}assets/${videoKey}-preview.jpg`}
          playsInline
          controls={started}
          controlsList="nodownload"
          preload="none"
          tabIndex={started ? 0 : -1}
          aria-label={label + ' trailer'}
          onPlay={handlePlay}
          onError={showError}
        />

        {!started && (
          <button
            ref={playRef}
            type="button"
            className="season-video-play"
            aria-label={(failed ? 'Retry ' : 'Play ') + label + ' trailer'}
            onClick={play}
          >
            {failed ? <RotateCw size={16} aria-hidden="true" /> : <Play size={16} fill="currentColor" aria-hidden="true" />}
            {failed ? 'Retry' : 'Play trailer'}
          </button>
        )}
      </div>
      {failed && <p className="season-video-error" role="status">The video couldn’t load. Try again.</p>}
      <figcaption className="season-video-label">
        <strong>{label}</strong>
        <span>Trailer</span>
      </figcaption>
    </figure>
  )
}

export function PreviousSeasons() {
  const activeVideo = useRef(null)

  function pauseOtherVideo(video) {
    if (activeVideo.current !== video) activeVideo.current?.pause()
    activeVideo.current = video
  }

  return (
    <section
      id="previous-seasons"
      className="seasons section on-dark"
      aria-labelledby="previous-seasons-title"
      tabIndex={-1}
    >
      <div className="event-wrap">
        <header className="seasons-head">
          <h2 id="previous-seasons-title" className="section-title">{PREVIOUS_SEASONS.heading}</h2>
          <p className="section-lede">
            Watch trailers from earlier seasons to see the authors, interviews and event format before you apply.
          </p>
        </header>

        <div className="seasons-gallery">
          {PREVIOUS_SEASONS.seasons.map((season) => (
            <SeasonVideo key={season.videoKey} {...season} onStart={pauseOtherVideo} />
          ))}
        </div>

      </div>
    </section>
  )
}
