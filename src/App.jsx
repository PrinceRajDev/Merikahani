/**
 * App.jsx — Root component
 *
 * Section build log:
 *  ✅ Phase 3 — Navbar + Hero (complete redesign)
 *  ✅ Phase 4 — Benefits
 *  ✅ Host feature
 *  ✅ Phase 6 — Invitation and How to Apply
 *  ✅ Phase 7 — Previous Seasons
 *  ✅ Phase 8 — Summary / Pricing / Enrollment countdown
 *  ✅ Phase 9 — Registration Form
 */

import { Navbar }   from '@components/layout'
import { Benefits, BenefitsSummary, Hero, HostFeature, HowToApply, PreviousSeasons, RegistrationForm } from '@components/sections'

function App() {
  return (
    <div className="min-h-screen bg-navy antialiased">
      <a className="event-skip-link" href="#main-content">Skip to content</a>
      {/* ── Sticky navbar ─────────────────────── */}
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <HostFeature />
        <Benefits />
        <HowToApply />
        <PreviousSeasons />
        <BenefitsSummary />
        <RegistrationForm />
      </main>

    </div>
  )
}

export default App

