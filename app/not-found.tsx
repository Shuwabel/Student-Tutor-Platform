import type { Metadata } from 'next'
import Link from 'next/link'
import Brand from '@/components/shell/Brand'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-8">
      <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Student Tutor Platform home">
        <Brand />
      </Link>
      <h1 className="mb-6 mt-6 border-b-2 border-brass pb-3 text-3xl font-bold tracking-tight">Page not found</h1>
      <Button asChild className="min-h-11">
        <Link href="/">Go to home</Link>
      </Button>
    </main>
  )
}
