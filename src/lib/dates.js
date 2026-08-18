/* Date arithmetic for the counter section. */

const MS_PER_DAY = 86400000

/* Parsed as local midnight, not UTC — otherwise the count can read a day off
   depending on the timezone. */
function parseLocal(iso) {
  const [y, m, d] = String(iso).split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function daysSince(iso, now = new Date()) {
  const start = parseLocal(iso)
  if (Number.isNaN(start.getTime())) return 0
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.max(0, Math.round((today - start) / MS_PER_DAY))
}

/* Calendar-accurate split, so "5 years, 12 days" is actually true rather than
   days/365 with the remainder hand-waved. */
export function yearsAndDays(iso, now = new Date()) {
  const start = parseLocal(iso)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (Number.isNaN(start.getTime()) || today < start) return { years: 0, days: 0 }

  let years = today.getFullYear() - start.getFullYear()
  const anniversary = new Date(start)
  anniversary.setFullYear(start.getFullYear() + years)

  if (anniversary > today) {
    years -= 1
    anniversary.setFullYear(anniversary.getFullYear() - 1)
  }

  return { years, days: Math.round((today - anniversary) / MS_PER_DAY) }
}

export function formatLongDate(iso) {
  const d = parseLocal(iso)
  if (Number.isNaN(d.getTime())) return String(iso)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

/* Day and month only. A birthday is annual — printing the year next to the
   candle would date the page rather than describe it. */
export function formatDayMonth(iso) {
  const d = parseLocal(iso)
  if (Number.isNaN(d.getTime())) return String(iso)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
}
