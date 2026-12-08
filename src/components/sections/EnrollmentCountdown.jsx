import { useEffect, useId, useRef, useState } from 'react'
import { SUMMARY } from '@constants/content'

function secondsUntilDeadline(deadline) {
  return Number.isFinite(deadline)
    ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
    : null
}

export function EnrollmentCountdown({
  configuredDeadline = import.meta.env.VITE_ENROLLMENT_DEADLINE,
  heading = SUMMARY.countdownLabel,
  pendingMessage = 'Enrollment deadline pending confirmation.',
  timerLabel = 'Enrollment countdown',
  visitorDurationMs,
  visitorStorageKey,
  visitorMessage = 'Countdown starts on your first visit in this browser.',
}) {
  const value = configuredDeadline?.trim() ?? ''
  const deadline = /T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(value) ? Date.parse(value) : NaN
  const visitorMode = !value && visitorDurationMs > 0 && Boolean(visitorStorageKey)
  const fallbackDeadline = useRef(null)
  const [seconds, setSeconds] = useState(() => secondsUntilDeadline(deadline))
  const titleId = useId()

  useEffect(() => {
    let endsAt = deadline
    if (visitorMode) {
      fallbackDeadline.current ??= Date.now() + visitorDurationMs
      endsAt = fallbackDeadline.current
      try {
        const stored = Number(window.localStorage.getItem(visitorStorageKey))
        if (Number.isFinite(stored) && stored > 0) {
          endsAt = stored
        } else {
          window.localStorage.setItem(visitorStorageKey, String(endsAt))
        }
      } catch {
        // Storage can be unavailable in restricted browsers.
      }
    }

    if (!Number.isFinite(endsAt)) {
      setSeconds(null)
      return
    }

    let timeout
    function update() {
      const remaining = endsAt - Date.now()
      setSeconds(Math.max(0, Math.ceil(remaining / 1000)))
      if (remaining > 0) timeout = window.setTimeout(update, remaining % 1000 || 1000)
    }

    update()
    return () => window.clearTimeout(timeout)
  }, [deadline, visitorMode, visitorDurationMs, visitorStorageKey])

  const units = seconds === null ? null : [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]

  return (
    <div className="enrollment-countdown">
      {(heading || seconds === null || visitorMode) && (
        <div>
          {heading && <h3 id={titleId}>{heading}</h3>}
          {seconds === null && <p>{pendingMessage}</p>}
          {visitorMode && seconds !== null && <p>{visitorMessage}</p>}
        </div>
      )}
      <dl className="enrollment-countdown-units" role="timer" aria-labelledby={heading ? titleId : undefined} aria-label={heading ? undefined : timerLabel}>
        {SUMMARY.countdownUnits.map((unit, index) => (
          <div key={unit}>
            <dt>{unit}</dt>
            <dd>{units ? String(units[index]).padStart(2, '0') : '—'}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
