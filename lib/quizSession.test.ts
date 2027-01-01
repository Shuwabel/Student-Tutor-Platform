import { describe, expect, it } from 'vitest'
import { deadlineOf, parseSession } from './quizSession'

describe('quiz session', () => {
  const saved = { startedAt: 1_000, answers: [2, 0], index: 9, review: false }

  it('fills missing answers as blank and keeps the question in range', () => {
    expect(parseSession(JSON.stringify(saved), 3)).toEqual({ startedAt: 1_000, answers: [2, 0, -1], index: 2, review: false })
  })
  it('ignores nothing, rubbish and a quiz with no questions', () => {
    expect(parseSession(null, 3)).toBeNull()
    expect(parseSession('{', 3)).toBeNull()
    expect(parseSession('{"answers":[]}', 3)).toBeNull()
    expect(parseSession(JSON.stringify(saved), 0)).toBeNull()
  })
  it('ends the given minutes after the start', () => {
    expect(deadlineOf(saved, 10)).toBe(601_000)
  })
})
