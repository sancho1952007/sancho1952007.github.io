'use client'

import { useState, useEffect, useRef } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const [theme, setThemeState] = useState<'dark' | 'light'>('dark')
  const [mounted, setMounted] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let saved: 'dark' | 'light' | null = null
    try {
      saved = (localStorage.getItem('theme') || sessionStorage.getItem('theme')) as 'dark' | 'light' | null
    } catch {}
    if (saved) {
      setThemeState(saved)
    } else {
      setThemeState(document.documentElement.classList.contains('light') ? 'light' : 'dark')
    }
    setMounted(true)
  }, [])

  // Page scroll progress, throttled to one update per animation frame.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const handleThemeToggle = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setThemeState(newTheme)
    try {
      localStorage.setItem('theme', newTheme)
      sessionStorage.setItem('theme', newTheme)
    } catch {}
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
      document.documentElement.style.colorScheme = 'dark'
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
      document.documentElement.style.colorScheme = 'light'
    }
  }

  // Drawer-only listeners: outside click, Escape and scroll locking are all
  // attached while the drawer is open instead of running globally forever.
  useEffect(() => {
    if (!drawerOpen) return

    function handleClick(e: MouseEvent) {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(e.target as Node)
      ) {
        setDrawerOpen(false)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setDrawerOpen(false)
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  function handleNavClick() {
    setDrawerOpen(false)
  }

  return (
    <>
      {/* Page scroll progress, pinned to the very top edge of the viewport. */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-0.5"
      >
        <div
          className="h-full origin-left"
          style={{
            backgroundColor: 'var(--accent)',
            transform: `scaleX(${progress})`,
            opacity: progress > 0.002 ? 1 : 0,
            transition: 'transform 80ms linear, opacity 200ms ease',
          }}
        />
      </div>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-20 py-3 md:py-7">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-6xl border-x-0 border-b md:border-x md:border-b-0 border-dashed"
          style={{
            backgroundColor: 'var(--background)',
            borderColor: 'var(--border-rule)',
          }}
        />
        <nav
          className="relative flex items-center justify-between max-w-5xl mx-auto"
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <a
            href="#"
            className="text-sm font-light tracking-widest transition-opacity duration-200 hover:opacity-60"
            style={{
              color: 'var(--foreground)',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'var(--font-geist-pixel-square)',
            }}
            aria-label="Sancho Godinho - home"
          >
            Sancho Godinho
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-light tracking-wide transition-opacity duration-200 hover:opacity-60"
                style={{
                  color: 'var(--muted-text)',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: 'var(--font-geist-pixel-square)',
                }}
              >
                {link.label}
              </a>
            ))}

            {/* Theme toggle */}
            <ThemeToggle theme={mounted ? theme : 'dark'} onToggle={handleThemeToggle} />
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex md:hidden items-center gap-4">
            <ThemeToggle theme={mounted ? theme : 'dark'} onToggle={handleThemeToggle} />
            <button
              ref={hamburgerRef}
              onClick={() => setDrawerOpen((v) => !v)}
              className="flex flex-col justify-center items-center gap-[5px] transition-opacity duration-200 hover:opacity-60"
              style={{ minHeight: '44px', minWidth: '44px', color: 'var(--foreground)' }}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
            >
              <span
                className="block h-px w-5 transition-transform duration-200"
                style={{
                  backgroundColor: 'var(--foreground)',
                  transform: drawerOpen ? 'translateY(5px) rotate(45deg)' : 'none',
                }}
              />
              <span
                className="block h-px w-5 transition-opacity duration-200"
                style={{
                  backgroundColor: 'var(--foreground)',
                  opacity: drawerOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-px w-5 transition-transform duration-200"
                style={{
                  backgroundColor: 'var(--foreground)',
                  transform: drawerOpen ? 'translateY(-5px) rotate(-45deg)' : 'none',
                }}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="fixed top-0 right-0 bottom-0 z-50 md:hidden flex flex-col pt-24 px-8 pb-10 transition-transform duration-300"
        style={{
          width: '72vw',
          maxWidth: '320px',
          backgroundColor: 'var(--background)',
          transform: drawerOpen ? 'translateX(0)' : 'translateX(100%)',
          borderLeft: '1px solid var(--border-rule)',
        }}
      >
        <nav className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="text-base font-light tracking-wide py-3 transition-opacity duration-200 hover:opacity-60"
              style={{ color: 'var(--muted-text)', minHeight: '44px', display: 'flex', alignItems: 'center', fontFamily: 'var(--font-geist-pixel-square)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}

function ThemeToggle({ theme, onToggle }: { theme: 'dark' | 'light'; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="transition-opacity duration-200 hover:opacity-60 flex items-center justify-center"
      style={{ color: 'var(--muted-text)', minHeight: '44px', minWidth: '44px' }}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark' ? (
        /* Sun icon */
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
          <line x1="8" y1="1" x2="8" y2="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="8" y1="13" x2="8" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="1" y1="8" x2="3" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="13" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="2.93" y1="2.93" x2="4.34" y2="4.34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="11.66" y1="11.66" x2="13.07" y2="13.07" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="2.93" y1="13.07" x2="4.34" y2="11.66" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="11.66" y1="4.34" x2="13.07" y2="2.93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        /* Moon icon */
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M13.5 9.5A6 6 0 1 1 6.5 2.5a4.5 4.5 0 0 0 7 7z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  )
}
