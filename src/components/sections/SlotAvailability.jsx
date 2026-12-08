export function SlotAvailability({ text }) {
  const [before, count, after] = text.split(/(\b\d+ slots?\b)/i)

  return <>{before}{count && <strong className="event-slots-count">{count}</strong>}{after}</>
}
