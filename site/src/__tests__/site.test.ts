import { describe, expect, it } from 'vitest'
import { NAV, NEW_URL, REQUESTS, SEARCH_URL } from '../lib/site'

describe('site data', () => {
  it('links requests to the support help desk', () => {
    for (const r of REQUESTS) expect(r.href).toMatch(/^https:\/\/github\.com\/chirag127\/support\/issues\/new\?template=/)
    expect(SEARCH_URL).toContain('chirag127/support/issues')
    expect(NEW_URL).toContain('/issues/new/choose')
  })
  it('keeps nav anchors on the home page', () => {
    for (const n of NAV) expect(n.href.startsWith('/#')).toBe(true)
  })
})
