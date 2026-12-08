import type { CSSProperties } from 'react'

/**
 * Shared typography and layout tokens. Keeping these in one place stops the
 * ad-hoc inline styles that previously drifted between sections.
 */

export const MONO_LABEL: CSSProperties = {
  fontSize: '11px',
  fontWeight: 400,
  textTransform: 'uppercase',
  letterSpacing: '0.12em',
  color: 'var(--muted-text)',
  lineHeight: 1.4,
  margin: 0,
  fontFamily: 'var(--font-mono, monospace)',
}

export const PIXEL_HEADING: CSSProperties = {
  fontFamily: 'var(--font-geist-pixel-square)',
  color: 'var(--foreground)',
  letterSpacing: '-0.01em',
  lineHeight: 1.2,
}

/** Body copy uses Geist for readability; the pixel face is reserved for
 *  headings, labels, nav and buttons. */
export const BODY_TEXT: CSSProperties = {
  fontSize: '15px',
  lineHeight: 1.7,
  color: 'var(--foreground)',
  fontFamily: 'var(--font-sans)',
}

export const MUTED_TEXT: CSSProperties = {
  ...BODY_TEXT,
  color: 'var(--muted-text)',
}

export const RULE_STYLE: CSSProperties = {
  borderColor: 'var(--border-rule)',
  borderTopWidth: '1px',
  borderStyle: 'dashed',
  marginBottom: '48px',
}

export const PAGE_PADDING = 'px-6 md:px-12 lg:px-20'
