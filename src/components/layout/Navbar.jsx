import { useEffect, useRef, useState } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { LOGOS } from '@constants/assets'
import { CTAS, SUMMARY } from '@constants/content'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'About the Host', href: '#about-host' },
  { label: 'How to Apply', href: '#how-to-apply' },
  { label: 'Previous Seasons', href: '#previous-seasons' },
  { label: 'Pricing', href: '#pricing' },
]

const registrationPrice = SUMMARY.price.split(' +GST')[0]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#hero')
  const [showMobileRegistration, setShowMobileRegistration] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section, #pricing'))
    const hero = document.getElementById('hero')
    const registration = document.getElementById('registration-form')
    const header = headerRef.current
    let frame

    function updateNavigation() {
      frame = undefined
      setScrolled(window.scrollY > 12)
      const activationLine = header.offsetHeight + 16
      setShowMobileRegistration(
        hero.getBoundingClientRect().bottom <= activationLine &&
          registration.getBoundingClientRect().top >= window.innerHeight,
      )
      const active = sections.findLast((section, index) => {
        const { top, height } = section.getBoundingClientRect()
        // A short final section can be fully visible before it reaches the header.
        const line = index === sections.length - 1
          ? Math.max(activationLine, window.innerHeight - height * 0.85)
          : activationLine
        return top <= line
      })
      setActiveSection(active ? '#' + active.id : '#hero')
    }

    function scheduleNavigation() {
      if (frame === undefined) frame = window.requestAnimationFrame(updateNavigation)
    }

    updateNavigation()
    window.addEventListener('scroll', scheduleNavigation, { passive: true })
    window.addEventListener('resize', scheduleNavigation)
    return () => {
      window.removeEventListener('scroll', scheduleNavigation)
      window.removeEventListener('resize', scheduleNavigation)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function closeMenu() {
    if (menuOpen) {
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
  }

  return (
    <>
    <header
      ref={headerRef}
      className="event-header"
      data-scrolled={scrolled}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) closeMenu()
      }}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
    >
      <div className="event-wrap event-header-inner">
        <a className="event-brand" href="#hero" onClick={closeMenu}>
          <img src={LOGOS.mkmkLogo} width="1280" height="519" alt="मेरी किताब मेरी कहानी" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="event-menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>

        <nav id="mobile-nav" className="event-nav" data-open={menuOpen} aria-label="Main navigation">
          <ul className="event-nav-list">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} aria-current={href === activeSection ? 'location' : undefined} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a className="event-button event-button-outline" href="#registration-form" aria-current={activeSection === '#registration-form' ? 'location' : undefined} onClick={closeMenu}>
            {CTAS.primary}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
    {showMobileRegistration && !menuOpen && (
      <div className="event-registration-rail">
        <strong>{registrationPrice}</strong>
        <a className="event-button event-button-primary" href="#registration-form">
          {CTAS.primary}
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    )}
    </>
  )
}
