import { LOGOS } from '@constants/assets'
import { META } from '@constants/content'

export function Footer() {
  return (
    <footer className="event-footer">
      <div className="event-wrap event-footer-inner">
        <img src={LOGOS.mkmkLogo} width="1280" height="519" alt="मेरी किताब मेरी कहानी" loading="lazy" decoding="async" />
        <p>{META.pageTitle} · {META.tagline} · {META.season} · Presented by {META.organiser}</p>
        <a href="#hero">Back to top</a>
      </div>
    </footer>
  )
}
