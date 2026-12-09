import { ArrowDown } from 'lucide-react'
import './Problems.css'

const problems = [
  {
    title: 'Visibility',
    text: 'Readers may never come across your book online.',
  },
  {
    title: 'Interview opportunities',
    text: 'A book listing leaves little room to talk about why you wrote it.',
  },
  {
    title: 'Book promotion',
    text: 'Word of mouth can only take you so far beyond friends and family.',
  },
]

export function Problems() {
  return (
    <section id="author-problems" className="problems section" aria-labelledby="problems-title" tabIndex={-1}>
      <div className="event-wrap problems-grid">
        <header className="problems-head">
          <h2 id="problems-title" className="section-title">The work after publishing</h2>
        </header>

        <div className="problems-detail">
          <ul className="problems-list" role="list">
            {problems.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <a className="event-link problems-bridge" href="#about-mkmk">
            See what MKMK offers
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
