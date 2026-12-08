import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight, Maximize2, X } from 'lucide-react'
import { Section } from '@components/layout'
import { BENEFITS as IMAGES, HOST, LOGOS, SEASONS } from '@constants/assets'
import { BENEFITS, HERO, META, URGENCY } from '@constants/content'
import { SlotAvailability } from './SlotAvailability'
import './Benefits.css'

const artwork = {
  'benefit-1': [
    { src: SEASONS.collage1, width: 1920, height: 1180, alt: 'Meri Kitab Meri Kahani author interview collage' },
    { src: SEASONS.collage2, width: 1920, height: 1180, alt: 'More authors featured in Meri Kitab Meri Kahani interviews' },
    { src: SEASONS.collage3, width: 1920, height: 1180, alt: 'Additional author interviews from Meri Kitab Meri Kahani' },
  ],
  'benefit-2': [
    { src: IMAGES.tenKViews, width: 1080, height: 1080, alt: '10,000+ views over a collage of authors' },
  ],
  'benefit-3': [
    { src: IMAGES.interviewCollage1, width: 1080, height: 1212, alt: 'Social promotion posters featuring authors and their books' },
    { src: IMAGES.interviewCollage2, width: 1080, height: 1212, alt: 'More Meri Kitab Meri Kahani social promotion posters' },
    { src: IMAGES.interviewCollage3, width: 1080, height: 1212, alt: 'Additional book and author promotion posters' },
  ],
  'benefit-4': [
    { src: SEASONS.recentPromo1, width: 500, height: 500, alt: 'Shalini Soni receiving a plaque on stage' },
    { src: SEASONS.recentPromo2, width: 500, height: 500, alt: 'Shalini Soni with a trophy and an award plaque' },
    { src: SEASONS.recentPromo3, width: 500, height: 500, alt: 'Shalini Soni receiving a framed award at a ceremony' },
  ],
  'benefit-5': [
    { src: IMAGES.bookPromotion, width: 1920, height: 2743, alt: 'Shalini Soni presenting three books' },
  ],
  'benefit-6': [
    { src: IMAGES.certificateTemplate, width: 2000, height: 1408, alt: 'Meri Kitab Meri Kahani certificate of participation' },
  ],
  'benefit-7': [
    { src: HOST.shalinSoniPhoto, width: 1920, height: 2743, alt: 'Participants holding their awards around a Meri Kitab Meri Kahani trophy' },
  ],
}

const layouts = [
  { className: 'benefit-feature', benefits: BENEFITS.slice(0, 1) },
  { className: 'benefit-pair benefit-reach', benefits: BENEFITS.slice(1, 3) },
  { className: 'benefit-feature benefit-host', benefits: BENEFITS.slice(3, 4) },
  { className: 'benefit-book', benefits: BENEFITS.slice(4, 5) },
  { className: 'benefit-pair benefit-keepsakes', benefits: BENEFITS.slice(5) },
]

const quickLinkLabels = {
  'benefit-1': 'Author interview',
  'benefit-2': '10K+ views',
  'benefit-3': 'Social media',
  'benefit-4': 'Award-winning host',
  'benefit-5': 'Book promotion',
  'benefit-6': 'Certificate',
  'benefit-7': 'Memento',
}

function Benefit({ benefit, onEnlarge }) {
  const { id, title, label, description, value, hostedBy } = benefit
  const images = artwork[id]
  const headingId = id + '-title'
  const views = id === 'benefit-2' ? title.split('10K+') : null
  const mediaRef = useRef(null)
  const nearViewport = useInView(mediaRef, { once: true, margin: '160px' })

  return (
    <article
      id={id}
      tabIndex={-1}
      className="benefit-entry"
      data-benefit={id}
      aria-labelledby={headingId}
    >
      <div className="benefit-copy">
        <p className="benefit-label">{label}</p>
        <h3 id={headingId}>
          {views ? <>{views[0]}<span className="benefit-views-figure">10K+</span>{views[1]}</> : title}
        </h3>
        <p className="benefit-description">{description}</p>
        {value && <p className="benefit-value">{value}</p>}
        {hostedBy && <p className="benefit-value benefit-credit">HOSTED BY <strong>{hostedBy}</strong></p>}
      </div>
      {images && (
        <div
          ref={mediaRef}
          className="benefit-media"
          data-multiple={images.length > 1}
        >
          {images.map((image) => (
            <button
              type="button"
              className="benefit-image-frame"
              key={image.src}
              aria-label={'Enlarge image: ' + image.alt}
              onClick={(event) => onEnlarge(image, event.currentTarget)}
            >
              <img
                {...image}
                src={nearViewport ? image.src : undefined}
                style={{ aspectRatio: image.width + ' / ' + image.height }}
                loading="lazy"
                decoding="async"
              />
              <span className="benefit-enlarge-icon" aria-hidden="true"><Maximize2 size={14} /></span>
            </button>
          ))}
        </div>
      )}
      {id === 'benefit-4' && <p className="benefit-mobile-season">{META.hostMobileSeason}</p>}
    </article>
  )
}

function UrgencyStrip() {
  return (
    <div className="benefit-urgency">
      <img src={LOGOS.mkmkLogo} width="1280" height="519" alt="मेरी किताब मेरी कहानी" loading="lazy" decoding="async" />
      <p className="current-season">{META.season}</p>
      <p className="benefit-urgency-slots"><SlotAvailability text={URGENCY.slotsMessage} /></p>
    </div>
  )
}

export function Benefits() {
  const [activeImage, setActiveImage] = useState(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)

  function enlargeImage(image, opener) {
    setActiveImage(image)
    openerRef.current = opener
    dialogRef.current.showModal()
  }

  function restoreImageFocus() {
    setActiveImage(null)
    openerRef.current?.focus()
  }

  return (
    <Section id="benefits" bg="navy" spacing="none" className="event-benefits" aria-labelledby="benefits-title" tabIndex={-1}>
      <div className="event-wrap">
        <header className="benefit-header">
          <h2 id="benefits-title">{HERO.sectionCta}</h2>
        </header>

        <nav className="benefit-quick-links" aria-label="Jump to a participation benefit">
          <ul>
            {BENEFITS.map(({ id }, index) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {quickLinkLabels[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {layouts.map(({ className, benefits }) => (
          <div className={'benefit-row ' + className} key={benefits[0].id}>
            {benefits.map((benefit) => (
              <Benefit key={benefit.id} benefit={benefit} onEnlarge={enlargeImage} />
            ))}
            {benefits[0].id === 'benefit-1' && <UrgencyStrip />}
          </div>
        ))}

        <div className="benefit-booking">
          <div className="benefit-booking-copy">
            <p className="benefit-booking-headline"><SlotAvailability text={URGENCY.midPageCta1} /></p>
            <UrgencyStrip />
          </div>
          <a className="event-button event-button-primary" href="#registration-form">
            {URGENCY.midPageCta2}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <dialog ref={dialogRef} className="benefit-image-dialog" aria-label="Enlarged benefit image" onClose={restoreImageFocus}>
        <button
          type="button"
          className="benefit-dialog-close"
          aria-label="Close enlarged image"
          onClick={() => dialogRef.current.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
        {activeImage && <img {...activeImage} />}
      </dialog>
    </Section>
  )
}

