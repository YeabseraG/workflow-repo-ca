import { describe, it, expect, beforeEach } from 'vitest'
import { getUsername } from '../js/utils/storage'

describe('getUserName', () => {
  beforeEach(() => localStorage.clear())

  it('returns the name from user object in storage', () => {
    localStorage.setItem('user', JSON.stringify({ name: 'Alice' }))
    expect(getUsername()).toBe('Alice')
  })

  it('returns null when no user exists in storage', () => {
    expect(getUsername()).toBe(null)
  })
})
