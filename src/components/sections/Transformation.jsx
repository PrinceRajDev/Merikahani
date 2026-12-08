import { ArrowRight } from 'lucide-react'
import { BENEFITS as IMAGES } from '@constants/assets'
import { BENEFITS } from '@constants/content'
import './Transformation.css'

const views = BENEFITS.find(({ id }) => id === 'benefit-2')

// Each author problem answered by an original participation benefit.
const changes = [
  {
    problem: 'No visibility',
    answer: '10K+ views and social media exposure',
    detail: 'Guaranteed 10K+ views on your content, and your participation highlighted across our social media platforms.',
    href: '#benefit-2',
    linkText: 'View the 10K+ views benefit',
  },
  {
    problem: 'No interviews',
    answer: 'A personal one-on-one author interview',
    detail: 'Share your story and insights with our audience, in an interview conducted by award-winning host Ms. Shalini Soni.',
    href: '#benefit-1',
    linkText: 'Explore the author interview',
  },
  {
    problem: 'No promotion',
    answer: 'Promotion of your book and its Amazon link',
    detail: 'Direct promotion of your book’s Amazon link to a targeted audience during the event.',
    href: '#benefit-5',
    linkText: 'Explore book promotion',
  },
  {
    problem: 'Limited reach',
    answer: 'A chance to connect with a wider audience',
    detail: 'Your participation is highlighted across our social media platforms, increasing your reach and visibility.',
    href: '#benefit-3',
    linkText: 'Explore social media promotion',
  },
]

export function Transformation() {
  return (
    <section id="transformation" data-nav="#about-mkmk" className="change section" aria-labelledby="change-title" tabIndex={-1}>
      <div className="event-wrap">
        <h2 id="change-title" className="section-title">What MKMK does for your book</h2>

        <div className="change-grid">
          <ol className="change-list" role="list">
            {changes.map(({ problem, answer, detail, href, linkText }) => (
              <li key={href}>
                <p className="change-problem"><span className="sr-only">Problem: </span>{problem}</p>
                <div className="change-answer">
                  <h3><span className="sr-only">With MKMK: </span>{answer}</h3>
                  <p>{detail}</p>
                  <a href={href} className="change-more">{linkText}<ArrowRight size={15} aria-hidden="true" /></a>
                </div>
              </li>
            ))}
          </ol>

          <aside className="change-stat" aria-labelledby="change-stat-title">
            <img
              src={IMAGES.tenKViews}
              width="1080"
              height="1080"
              alt="MKMK artwork featuring a collage of authors and the 10,000+ views headline"
              loading="lazy"
              decoding="async"
            />
            <div className="change-stat-copy">
              <h3 id="change-stat-title">Guaranteed 10K+ views</h3>
              <p>{views.description}</p>
              <a className="event-link" href="#benefit-2">See benefit #2<ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </aside>

        </div>
      </div>
    </section>
  )
}
