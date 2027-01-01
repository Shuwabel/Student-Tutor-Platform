/** A quiz in progress, kept in the browser tab until it is submitted. */
export interface QuizSession {
  startedAt: number
  answers: number[]
  index: number
  review: boolean
}

export const sessionKey = (quizId: string, userId: string) => `quiz-session:${quizId}:${userId}`

export const deadlineOf = (session: Pick<QuizSession, 'startedAt'>, minutes: number) => session.startedAt + minutes * 60_000

export function parseSession(raw: string | null, count: number): QuizSession | null {
  if (!raw || count === 0) return null
  try {
    const s = JSON.parse(raw) as QuizSession
    if (typeof s.startedAt !== 'number' || !Array.isArray(s.answers)) return null
    const answers = Array.from({ length: count }, (_, i) => (typeof s.answers[i] === 'number' ? s.answers[i] : -1))
    return { startedAt: s.startedAt, answers, index: Math.min(Math.max(0, s.index || 0), count - 1), review: !!s.review }
  } catch {
    return null
  }
}

export function readSession(key: string, count: number): QuizSession | null {
  try {
    return parseSession(sessionStorage.getItem(key), count)
  } catch {
    return null
  }
}

export function clearSession(key: string) {
  try {
    sessionStorage.removeItem(key)
  } catch {
    /* storage may be unavailable */
  }
}
