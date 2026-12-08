import { ArrowDown, ArrowRight, Eye, Megaphone, Mic, Play } from 'lucide-react'
import { CTAS } from '@constants/content'
import './Hero.css'

const interviewId = 'sZeAKs51bls'
const interviewUrl = `https://www.youtube.com/watch?v=${interviewId}`
const interviewArtwork = `https://i.ytimg.com/vi/${interviewId}/maxresdefault.jpg`

// What every Season 12 participant receives (benefits #2, #1 and #5).
const proof = [
  { icon: Eye, title: 'Guaranteed 10K+ views' },
  { icon: Mic, title: 'One-on-one author interview' },
  { icon: Megaphone, title: 'Book promotion' },
]

export function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="event-wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-edition">For published authors <span>Season 12</span></p>
          <h1 id="hero-title">
            Your book is published.{' '}
            <span className="hero-title-turn">Will readers find it?</span>
          </h1>
          <p className="hero-lede">
            Without visibility, interviews or promotion, it can be hard for readers to discover your book.
          </p>
          <p className="hero-offer">
            <strong>Meri Kitab Meri Kahani</strong> helps you share the story behind your book in a one-on-one
            interview with Shalini Soni.
          </p>
          <div className="event-actions hero-actions">
            <a className="event-button event-button-primary" href="#registration-form">
              {CTAS.primary}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="event-link" href="#about-mkmk">
              How MKMK helps
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-showcase">
          <figure className="hero-video">
            <a
              className="hero-video-frame"
              href={interviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch the Season 11 interview with Jaya Ankur Singhania and Shalini Soni on YouTube (opens in a new tab)"
            >
              <img
                src={interviewArtwork}
                width="1280"
                height="720"
                alt="Nine Flames of Bharat book cover between Shalini Soni and Jaya Ankur Singhania"
                fetchPriority="high"
              />
              <span className="hero-video-play" aria-hidden="true">
                <Play size={16} fill="currentColor" /> Watch interview
              </span>
            </a>
            <figcaption className="hero-video-caption">
              <cite className="hero-video-title">Nine Flames of Bharat</cite>
              <span className="hero-video-meta">Jaya Ankur Singhania with Shalini Soni · Season 11</span>
            </figcaption>
          </figure>

          <ul className="hero-proof" role="list" aria-label="Included in Season 12">
            {proof.map(({ icon: Icon, title }) => (
              <li key={title}>
                <Icon size={18} aria-hidden="true" />
                <span>{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
