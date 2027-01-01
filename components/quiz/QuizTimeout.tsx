'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { secondsLeft } from '@/lib/quiz'
import { clearSession, deadlineOf, readSession, sessionKey } from '@/lib/quizSession'
import { useStore } from '@/lib/store'

/** Submits a quiz whose time runs out while the learner is on another page. On its own page the quiz does this itself. */
export default function QuizTimeout({ userId }: { userId: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const quizzes = useStore((s) => s.quizzes)
  const submitAttempt = useStore((s) => s.submitAttempt)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const check = () => {
      let next = Infinity
      for (const quiz of quizzes) {
        if (pathname === `/assessments/${quiz.id}`) continue
        const key = sessionKey(quiz.id, userId)
        const session = readSession(key, quiz.questions.length)
        if (!session) continue
        const left = secondsLeft(deadlineOf(session, quiz.minutes), Date.now())
        if (left > 0) {
          next = Math.min(next, left)
          continue
        }
        const attempt = submitAttempt({ quizId: quiz.id, answers: session.answers, durationSec: quiz.minutes * 60 })
        if (!attempt) continue
        clearSession(key)
        toast.message(`Time is up, so your answers to ${quiz.title} were submitted.`, {
          duration: 15_000,
          action: { label: 'See results', onClick: () => router.push(`/assessments/${quiz.id}/results?attempt=${attempt.id}`) },
        })
      }
      if (next < Infinity) timer = setTimeout(check, next * 1000)
    }
    check()
    return () => clearTimeout(timer)
  }, [pathname, quizzes, submitAttempt, userId, router])

  return null
}
