import { describe, expect, it } from 'vitest'
import { dateFromKey, monthGridDays, pragueDateKey, pragueDateTime } from './prague-time'

describe('Prague time helpers', () => {
  it('uses the Prague calendar date instead of the browser UTC date', () => {
    expect(pragueDateKey(new Date('2026-12-05T23:30:00Z'))).toBe('2026-12-06')
  })

  it('converts a Prague wall-clock appointment to the correct instant', () => {
    expect(pragueDateTime('2026-12-07', '14:00').toISOString()).toBe('2026-12-07T13:00:00.000Z')
  })

  it('builds a Monday-first calendar grid from a UTC-stable date', () => {
    const days = monthGridDays(dateFromKey('2026-12-01'))
    expect(days).toHaveLength(42)
    expect(days[0].toISOString()).toBe('2026-11-30T12:00:00.000Z')
  })
})
