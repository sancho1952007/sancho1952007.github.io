'use client'

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'

// Avoids the server-render warning that bare useLayoutEffect produces.
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * Reveals children once as they scroll into view.
 *
 * The markup ships visible so no-JS and crawler renders get the content. Before
 * paint on the client the element is marked "pending" so it can animate in,
 * then an IntersectionObserver flips it to "revealed". Reduced-motion users and
 * browsers without IntersectionObserver are revealed immediately.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'p' | 'span'
}) {
  const ref = useRef<HTMLElement | null>(null)

  useIsomorphicLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      node.dataset.revealed = 'true'
      return
    }

    node.dataset.revealPending = 'true'

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true')
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = ref.current
    if (!node || delay === 0) return
    node.style.transitionDelay = `${delay}ms`
  }, [delay])

  return (
    <Tag ref={ref as never} className={`reveal ${className}`.trim()}>
      {children}
    </Tag>
  )
}
