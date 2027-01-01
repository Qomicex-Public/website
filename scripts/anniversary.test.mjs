import assert from 'node:assert/strict'
import test from 'node:test'
import { isFirstAnniversary } from '../src/lib/anniversary.ts'

test('first anniversary appears from Jan 1 through Jan 7, China time', () => {
  assert.equal(isFirstAnniversary(Date.parse('2026-12-31T15:59:59.999Z')), false)
  assert.equal(isFirstAnniversary(Date.parse('2026-12-31T16:00:00Z')), true)
  assert.equal(isFirstAnniversary(Date.parse('2027-01-07T15:59:59.999Z')), true)
  assert.equal(isFirstAnniversary(Date.parse('2027-01-07T16:00:00Z')), false)
  assert.equal(isFirstAnniversary(Date.parse('2028-01-01T00:00:00Z')), false)
})
