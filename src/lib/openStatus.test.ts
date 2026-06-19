import { describe, it, expect, vi, afterEach } from 'vitest'
import { getOpenStatus } from './openStatus'

afterEach(() => {
  vi.useRealTimers()
})

describe('getOpenStatus', () => {
  it('returns closed on Thursday in Madrid time', () => {
    // Thursday 2026-06-18 20:00 UTC = 22:00 Madrid CEST
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-18T20:00:00Z'))
    const result = getOpenStatus()
    expect(result.isOpen).toBe(false)
    expect(result.label.toLowerCase()).toContain('closed')
  })

  it('returns open on Friday evening in Madrid time', () => {
    // Friday 2026-06-19 18:00 UTC = 20:00 Madrid CEST — within 16:00–00:00
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-19T18:00:00Z'))
    const result = getOpenStatus()
    expect(result.isOpen).toBe(true)
    expect(result.label.toLowerCase()).toMatch(/open/)
  })

  it('returns not-yet-open before 16:00 on a Monday', () => {
    // Monday 2026-06-22 10:00 UTC = 12:00 Madrid CEST — before opening
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-22T10:00:00Z'))
    const result = getOpenStatus()
    expect(result.isOpen).toBe(false)
    expect(result.label.toLowerCase()).toMatch(/opens/)
  })
})
