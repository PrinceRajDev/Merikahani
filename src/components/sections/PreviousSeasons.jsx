import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Play, RotateCw } from 'lucide-react'
import { Section } from '@components/layout'
import { VIDEOS } from '@constants/assets'
import { PREVIOUS_SEASONS } from '@constants/content'
import './PreviousSeasons.css'

function SeasonVideo({ label, videoKey, previewAt, onStart }) {
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const playRef = useRef(null)
  const playRequested = useRef(false)
  const nearViewport = useInView(frameRef, { once: true, margin: '160px' })
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  function showError() {
    setFailed(true)
    setStarted(false)
  }

  function play() {
    const video = videoRef.current
    playRequested.current = true
    if (failed) {
      setFailed(false)
      video.load()
    } else if (previewAt && video.currentTime === previewAt) {
      video.currentTime = 0
    }
    video.play().catch((error) => {
      if (error.name !== 'AbortError') showError()
    })
  }

  function previewFrame(event) {
    if (previewAt && !playRequested.current) event.currentTarget.currentTime = previewAt
  }

  function handlePlay(event) {
    const video = event.currentTarget
    onStart(video)
    if (document.activeElement === playRef.current) video.focus()
    setStarted(true)
  }

  return (
    <figure ref={frameRef} className="season-video">
      <div className="season-video-frame">
        <video
          ref={videoRef}
          src={VIDEOS[videoKey]}
          poster={`${import.meta.env.BASE_URL}assets/${videoKey}-preview.jpg`}
          playsInline
          controls={started}
          controlsList="nodownload"
          preload={nearViewport ? 'metadata' : 'none'}
          tabIndex={started ? 0 : -1}
          aria-label={label + ' trailer'}
          onLoadedMetadata={previewFrame}
          onPlay={handlePlay}
          onError={showError}
        />

        {!started && (
          <button
            ref={playRef}
            type="button"
            className="event-play-button season-video-play"
            aria-label={(failed ? 'Retry ' : 'Play ') + label + ' trailer'}
            onClick={play}
          >
            {failed ? <RotateCw size={20} aria-hidden="true" /> : <Play size={22} fill="currentColor" aria-hidden="true" />}
          </button>
        )}
        {failed && <p className="season-video-error" role="status">The video couldn’t load. Try again.</p>}
      </div>
      <figcaption className="season-video-label">{label}</figcaption>
    </figure>
  )
}

const [headingLead, headingAccent] = PREVIOUS_SEASONS.heading.split(/ (?=Previous Seasons$)/)

export function PreviousSeasons() {
  const activeVideo = useRef(null)

  function pauseOtherVideo(video) {
    if (activeVideo.current !== video) activeVideo.current?.pause()
    activeVideo.current = video
  }

  return (
    <Section
      id="previous-seasons"
      bg="navy"
      spacing="none"
      className="seasons-gallery"
      aria-labelledby="previous-seasons-title"
      tabIndex={-1}
    >
      <div className="seasons-light" aria-hidden="true" />
      <div className="event-wrap">
        <header className="seasons-heading">
          <h2 id="previous-seasons-title">{headingLead}{' '}<em>{headingAccent}</em></h2>
        </header>

        <div className="seasons-sequence">
          {PREVIOUS_SEASONS.seasons.map((season) => (
            <SeasonVideo key={season.videoKey} {...season} onStart={pauseOtherVideo} />
          ))}
        </div>
      </div>
    </Section>
  )
}

