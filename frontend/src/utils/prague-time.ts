export const CONSULTATION_TIME_ZONE = 'Europe/Prague'

const dateKeyFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: CONSULTATION_TIME_ZONE,
})

const wallClockFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: CONSULTATION_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})

export function pragueDateKey(value: Date) {
  return dateKeyFormatter.format(value)
}

export function dateFromKey(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day, 12))
}

export function pragueDateTime(dateKey: string, time: string) {
  const [year, month, day] = dateKey.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const requestedWallTime = Date.UTC(year, month - 1, day, hour, minute)
  let timestamp = requestedWallTime

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = wallClockFormatter.formatToParts(new Date(timestamp))
    const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
    const observedWallTime = Date.UTC(
      Number(values.year),
      Number(values.month) - 1,
      Number(values.day),
      Number(values.hour),
      Number(values.minute),
      Number(values.second),
    )
    const correction = requestedWallTime - observedWallTime
    timestamp += correction
    if (correction === 0) break
  }

  return new Date(timestamp)
}

export function monthGridDays(month: Date) {
  const first = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), 1, 12))
  first.setUTCDate(first.getUTCDate() - ((first.getUTCDay() + 6) % 7))
  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(first)
    day.setUTCDate(first.getUTCDate() + index)
    return day
  })
}
