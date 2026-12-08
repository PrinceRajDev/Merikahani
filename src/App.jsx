/**
 * App.jsx — Root component
 *
 * Page story (management feedback, 8 Dec 2026):
 *  author's struggle → recognition → MKMK as the solution → transformation →
 *  real event proof → host credibility → benefits → how to apply → pricing →
 *  registration.
 */

import { useEffect } from 'react'
import { Footer, Navbar } from '@components/layout'
import {
  Benefits,
  BenefitsSummary,
  Hero,
  HostFeature,
  HowToApply,
  MkmkIntro,
  PreviousSeasons,
  Problems,
  RegistrationForm,
  Transformation,
} from '@components/sections'

function App() {
  // Only one video plays at a time anywhere on the page.
  useEffect(() => {
    function pauseOthers(event) {
      document.querySelectorAll('video').forEach((video) => {
        if (video !== event.target && !video.paused) video.pause()
      })
    }
    document.addEventListener('play', pauseOthers, true)
    return () => document.removeEventListener('play', pauseOthers, true)
  }, [])

  return (
    <div className="min-h-screen antialiased">
      <a className="event-skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Problems />
        <MkmkIntro />
        <Transformation />
        <PreviousSeasons />
        <HostFeature />
        <Benefits />
        <HowToApply />
        <BenefitsSummary />
        <RegistrationForm />
      </main>

      <Footer />
    </div>
  )
}

export default App
