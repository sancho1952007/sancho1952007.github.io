'use client'

import { useCallback, useEffect, useState } from 'react'
import Preloader from './preloader'

const SESSION_KEY = 'preloader-seen'

export default function PreloaderGate({
  skipPreloader = false,
  initialProjectSlug,
}: {
  skipPreloader?: boolean
  initialProjectSlug?: string
}) {
  // Start hidden and only show after mount once we know this is a fresh
  // session. This avoids an opaque overlay flashing for returning visitors.
  const [showPreloader, setShowPreloader] = useState(false)

  useEffect(() => {
    if (skipPreloader || initialProjectSlug) return
    if (window.location.pathname.startsWith('/project/')) return
    if (new URLSearchParams(window.location.search).has('skip')) return

    let seen = false
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {}
    if (seen) return

    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {}
    setShowPreloader(true)
  }, [skipPreloader, initialProjectSlug])

  const handleComplete = useCallback(() => setShowPreloader(false), [])

  return showPreloader ? <Preloader onComplete={handleComplete} /> : null
}
