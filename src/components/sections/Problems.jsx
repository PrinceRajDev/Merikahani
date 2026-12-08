import { ArrowDown } from 'lucide-react'
import './Problems.css'

const problems = [
  {
    title: 'Visibility',
    text: 'Your book can be available online and still go unnoticed by readers looking for their next read.',
  },
  {
    title: 'Interview opportunities',
    text: 'A book listing leaves little room to talk about what inspired you or how the story came together.',
  },
  {
    title: 'Book promotion',
    text: 'It is easier to share your book with people you already know than to reach new readers beyond that circle.',
  },
]

export function Problems() {
  return (
    <section id="author-problems" className="problems section" aria-labelledby="problems-title" tabIndex={-1}>
      <div className="event-wrap problems-grid">
        <header className="problems-head">
          <h2 id="problems-title" className="section-title">The work after publishing</h2>
          <p className="problems-lede">A listing gives people somewhere to buy your book. They still need a way to hear about it.</p>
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
