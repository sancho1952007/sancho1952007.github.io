import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { applyHead } from '@/lib/head'

export default function NotFoundPage() {
  useEffect(() => {
    applyHead({
      title: 'Page not found | Sancho Godinho',
      robots: 'noindex, follow',
    })
  }, [])

  return (
    <main className="flex min-h-screen items-center px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto w-full">
        <p
          className="font-mono"
          style={{
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--muted-text)',
            marginBottom: '18px',
          }}
        >
          404
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-geist-pixel-square)',
            fontSize: 'clamp(36px, 6vw, 64px)',
            lineHeight: 1.05,
            color: 'var(--foreground)',
            marginBottom: '18px',
          }}
        >
          Page not found
        </h1>
        <p
          className="font-light"
          style={{
            fontSize: '16px',
            lineHeight: 1.7,
            color: 'var(--muted-text)',
            maxWidth: '52ch',
            marginBottom: '28px',
          }}
        >
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="flex flex-wrap gap-6">
          <Link to="/" style={{ color: 'var(--accent)', fontSize: '14px' }}>
            Back to Sancho Godinho&apos;s portfolio →
          </Link>
          <Link to="/#projects" style={{ color: 'var(--accent)', fontSize: '14px' }}>
            Browse projects →
          </Link>
        </div>
      </div>
    </main>
  )
}
