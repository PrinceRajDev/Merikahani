import { useRef, useState } from 'react'
import { ArrowRight, Maximize2, X } from 'lucide-react'
import { BENEFITS as IMAGES, HOST, SEASONS } from '@constants/assets'
import { BENEFITS, HERO, META, URGENCY } from '@constants/content'
import { displayCase, sentenceCase } from '@utils'
import { SlotAvailability } from './SlotAvailability'
import './Benefits.css'

const benefit = Object.fromEntries(BENEFITS.map((item) => [item.id, item]))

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

const quickLinkLabels = {
  'benefit-1': 'Author interview',
  'benefit-2': '10K+ views',
  'benefit-3': 'Social media',
  'benefit-4': 'Award-winning host',
  'benefit-5': 'Book promotion',
  'benefit-6': 'Certificate',
  'benefit-7': 'Memento',
}

/** Original value strings, shown without their surrounding brackets. */
const valueText = (value) => value?.replace(/^\(|\)$/g, '')

function BenefitCopy({ item }) {
  const { id, title, label, description, value } = item
  return (
    <div className="benefit-copy">
      <p className="benefit-label">{label}</p>
      <h3 id={id + '-title'}>{displayCase(title)}</h3>
      <p className="benefit-description">{description}</p>
      {value && <p className="benefit-value">{valueText(value)}</p>}
    </div>
  )
}

function BenefitMedia({ id, onEnlarge, className = '' }) {
  const images = artwork[id]

  return (
    <div className={'benefit-media ' + className}>
      {images.map((image) => (
        <button
          type="button"
          className="benefit-image"
          key={image.src}
          aria-label={'Enlarge image: ' + image.alt}
          onClick={(event) => onEnlarge(image, event.currentTarget)}
        >
          <img
            {...image}
            style={{ aspectRatio: image.width + ' / ' + image.height }}
            loading="lazy"
            decoding="async"
          />
          <span className="benefit-enlarge-icon" aria-hidden="true"><Maximize2 size={14} /></span>
        </button>
      ))}
    </div>
  )
}

function Benefit({ id, className, onEnlarge, mediaClassName, children }) {
  return (
    <article id={id} tabIndex={-1} className={'benefit ' + className} aria-labelledby={id + '-title'}>
      <BenefitCopy item={benefit[id]} />
      {artwork[id] && <BenefitMedia id={id} onEnlarge={onEnlarge} className={mediaClassName} />}
      {children}
    </article>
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

  const host = benefit['benefit-4']

  return (
    <section id="benefits" className="benefits section" aria-labelledby="benefits-title" tabIndex={-1}>
      <div className="event-wrap">
        <header className="benefits-head">
          <div>
            <p className="eyebrow">Seven participation benefits</p>
            <h2 id="benefits-title" className="section-title">{HERO.sectionCta}</h2>
          </div>
          <nav className="benefit-quick-links" aria-label="Jump to a participation benefit">
            <ul>
              {BENEFITS.map(({ id }, index) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <span aria-hidden="true">{index + 1}</span>
                    {quickLinkLabels[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* 1 — The interview */}
        <div className="benefit-group">
          <Benefit id="benefit-1" className="benefit-lead" mediaClassName="benefit-mosaic" onEnlarge={enlargeImage} />
        </div>

        <div className="benefit-group">
          <p className="benefit-group-label">Reach &amp; promotion</p>
          <div className="benefit-reach">
            <Benefit id="benefit-2" className="benefit-views" mediaClassName="benefit-views-media" onEnlarge={enlargeImage} />
            <Benefit id="benefit-3" className="benefit-social" mediaClassName="benefit-posters" onEnlarge={enlargeImage} />
          </div>
        </div>

        <div className="benefit-group benefit-pair">
          <article id="benefit-4" tabIndex={-1} className="benefit benefit-host" aria-labelledby="benefit-4-title">
            <p className="benefit-label">{host.label}</p>
            <h3 id="benefit-4-title">{sentenceCase(host.title)}</h3>
            <p className="benefit-description">{host.description}</p>
            <p className="benefit-host-credit">Hosted by <strong>{host.hostedBy}</strong></p>
            <a className="event-link" href="#about-host">About the host<ArrowRight size={15} aria-hidden="true" /></a>
          </article>
          <Benefit id="benefit-5" className="benefit-book" mediaClassName="benefit-book-media" onEnlarge={enlargeImage} />
        </div>

        <div className="benefit-group">
          <p className="benefit-group-label">Keepsakes</p>
          <div className="benefit-pair benefit-keepsakes">
            <Benefit id="benefit-6" className="benefit-keepsake" mediaClassName="benefit-certificate-media" onEnlarge={enlargeImage} />
            <Benefit id="benefit-7" className="benefit-keepsake" mediaClassName="benefit-memento-media" onEnlarge={enlargeImage} />
          </div>
        </div>

        <div className="benefit-booking">
          <div>
            <p className="benefit-booking-season">{META.season.replace(' - ', ' ')}</p>
            <p className="benefit-booking-headline"><SlotAvailability text={sentenceCase(URGENCY.midPageCta1)} /></p>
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
    </section>
  )
}
