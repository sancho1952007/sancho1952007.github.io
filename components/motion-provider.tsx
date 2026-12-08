'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Makes every Framer animation respect the user's reduced-motion setting.
 * The CSS media query cannot reach JS-driven transforms, so this is the
 * authoritative switch for motion added via framer-motion.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
