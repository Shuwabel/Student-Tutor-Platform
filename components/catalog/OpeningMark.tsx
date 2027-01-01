'use client'

import { useLinkStatus } from 'next/link'

/** Inside a Link: says the next page is on its way, for as long as it takes. */
export default function OpeningMark() {
  const { pending } = useLinkStatus()
  return (
    <span role="status" className="absolute bottom-2 right-4 text-sm font-semibold text-primary">
      {pending ? 'Opening…' : ''}
    </span>
  )
}
