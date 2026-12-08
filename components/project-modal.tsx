'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Project } from '@/lib/projects'

type ProjectModalProps = {
  project: Project
  open: boolean
  originRect: DOMRect | null
  animateFromCard: boolean
  onClose: () => void
  onExitComplete: () => void
}

export default function ProjectModal({
  project,
  open,
  originRect,
  animateFromCard,
  onClose,
  onExitComplete,
}: ProjectModalProps) {
  const [viewport, setViewport] = useState(() =>
    typeof window !== 'undefined'
      ? { width: window.innerWidth, height: window.innerHeight }
      : { width: 1200, height: 800 }
  )
  const cardRef = useRef<HTMLDivElement | null>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const updateViewport = () => {
      setViewport((prev) => {
        const width = window.innerWidth
        const height = window.innerHeight
        return prev.width === width && prev.height === height
          ? prev
          : { width, height }
      })
    }
    updateViewport()
    window.addEventListener('resize', updateViewport)
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  // Focus management: remember what was focused, move focus into the dialog,
  // trap Tab inside it, and restore focus when it closes.
  useEffect(() => {
    if (!open) return

    restoreFocusRef.current = document.activeElement as HTMLElement | null
    const node = cardRef.current
    const focusables = () =>
      node?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ) ?? []
    focusables()[0]?.focus()

    function handleKey(e: KeyboardEvent) {
      if (e.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      restoreFocusRef.current?.focus?.()
    }
  }, [open])

  const targetRect = originRect
  const canMorph =
    !!targetRect && targetRect.width > 0 && targetRect.height > 0 && animateFromCard

  const { width: vw, height: vh } = viewport
  const isDesktop = vw >= 768
  const modalWidth = Math.min(672, vw - (isDesktop ? 64 : 32))

  // Morph from the card's on-screen rectangle to the modal's resting position.
  const initialScale = canMorph ? targetRect.width / modalWidth : 0.96
  const deltaX = canMorph ? targetRect.left + targetRect.width / 2 - vw / 2 : 0
  const deltaY = canMorph ? targetRect.top + targetRect.height / 2 - vh / 2 : 0

  const duration = reduceMotion ? 0 : open ? 0.4 : 0.3
  const ease = [0.22, 1, 0.36, 1] as const

  const fromCard = canMorph && !reduceMotion
  const initial = fromCard
    ? { x: deltaX, y: deltaY, scale: initialScale, opacity: 1 }
    : { x: 0, y: 0, scale: 0.98, opacity: 0 }
  const exit = fromCard
    ? { x: deltaX, y: deltaY, scale: initialScale, opacity: 1 }
    : { x: 0, y: 0, scale: 0.98, opacity: 0 }

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {open && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration }}
          className="fixed inset-0 z-50"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(2px)' }}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      {open && (
        <motion.div
          key="project-modal-wrapper"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-none"
        >
          <motion.div
            key="project-modal-card"
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={initial}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            exit={exit}
            transition={{ duration, ease }}
            className="relative w-full max-w-2xl max-h-[90vh] pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full overflow-hidden rounded-xl bg-[var(--background)] border border-[var(--border-rule)] flex flex-col max-h-[90vh] shadow-2xl">
              <button
                onClick={onClose}
                className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-200 hover:bg-black/70 border-none cursor-pointer"
                aria-label="Close project details"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              <div className="w-full shrink-0 overflow-hidden" style={{ backgroundColor: 'var(--border-rule)' }}>
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: '48vh' }}
                  decoding="async"
                />
              </div>

              <div className="p-6 md:p-8 flex-1 overflow-y-auto">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <h3
                    id="project-modal-title"
                    className="text-2xl md:text-3xl font-medium"
                    style={{ color: 'var(--foreground)', fontFamily: 'var(--font-geist-pixel-square)' }}
                  >
                    {project.name}
                  </h3>
                  {project.status ? (
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '10px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--muted-text)',
                        border: '1px solid var(--border-rule)',
                        borderRadius: '4px',
                        padding: '2px 8px',
                      }}
                    >
                      {project.status}
                    </span>
                  ) : null}
                </div>
                <p
                  className="mb-6 leading-relaxed font-light"
                  style={{ fontSize: '15px', color: 'var(--muted-text)', fontFamily: 'var(--font-sans)' }}
                >
                  {project.description}
                </p>

                {project.techStack?.length ? (
                  <div className="mb-8">
                    <p
                      style={{
                        fontSize: '11px',
                        fontFamily: 'var(--font-mono, monospace)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.12em',
                        color: 'var(--muted-text)',
                        marginBottom: '10px',
                      }}
                    >
                      Tech stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-light"
                          style={{
                            fontSize: '12px',
                            color: 'var(--foreground)',
                            border: '1px solid var(--border-rule)',
                            borderRadius: '4px',
                            padding: '3px 9px',
                            lineHeight: 1.6,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md transition-opacity duration-200 hover:opacity-80 font-medium"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--background)', textDecoration: 'none', minHeight: '44px' }}
                >
                  Visit Project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
