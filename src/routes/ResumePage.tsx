import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SITE_URL } from '@/lib/seo'
import Navbar from '@/components/navbar'
import { applyHead } from '@/lib/head'
import PrintButton from '@/components/print-button'

const TITLE = 'Résumé — Sancho Godinho'
const DESCRIPTION =
  'Résumé of Sancho Godinho — software developer, cybersecurity researcher, and open-source contributor in Mumbai. Experience, skills, projects, and security research.'

const EXPERIENCE = [
  {
    role: 'Open to Work',
    org: 'Available for new opportunities',
    period: 'November 2026 – Present',
    meta: 'Mumbai (on-site) / Remote',
    points: [
      'Seeking roles in software development, open source, developer tooling, and technology-focused teams.',
    ],
  },
  {
    role: 'Community Manager & OSS Developer',
    org: 'Dodo Payments',
    period: 'October 2025 – October 2026',
    meta: 'Part-time · Remote',
    points: [
      'Managed the Dodo Payments Discord community: engagement, technical support, and moderation.',
      'Core maintainer across multiple open-source projects.',
      'Authored the Dodo Payments CLI (github.com/dodopayments/dodopayments-cli).',
      'Built and maintained the Discord bot from scratch.',
      'Developed the migration tool (dodo-migrate) and created the sync engine (dodo-sync).',
      'Reviewed pull requests and maintained code quality, reliability, and long-term maintainability.',
    ],
  },
]

const SKILLS = [
  { label: 'Languages & runtimes', items: 'JavaScript, TypeScript, Python, Bash, Bun, Node.js' },
  { label: 'Web & app', items: 'React, React Native, Expo, Elysia, Next.js, HTML, CSS, WebSockets, Socket.io' },
  { label: 'Data & infra', items: 'MongoDB, Redis, Docker, Tailscale, UFW, server management, infrastructure optimization' },
  { label: 'Security', items: 'Web security, vulnerability research, responsible disclosure, server security, secure deployment' },
]

const RESEARCH = ['Amazon', 'LemonSqueezy', 'Dodo Payments', 'Crazy Games', 'Smash Karts', 'Codesphere']

const CONTACT = [
  { label: 'Email', value: 'sancho@sg-app.com', href: 'mailto:sancho@sg-app.com' },
  { label: 'GitHub', value: 'github.com/sancho1952007', href: 'https://github.com/sancho1952007' },
  { label: 'LinkedIn', value: 'linkedin.com/in/sancho-godinho', href: 'https://www.linkedin.com/in/sancho-godinho/' },
  { label: 'HackerOne', value: 'hackerone.com/sancho-godinho', href: 'https://hackerone.com/sancho-godinho?type=user' },
  { label: 'Website', value: 'sancho.sg-app.com', href: SITE_URL },
]

const LABEL = {
  fontSize: '11px',
  fontFamily: 'var(--font-mono, monospace)',
  textTransform: 'uppercase',
  letterSpacing: '0.12em',
  color: 'var(--muted-text)',
} as const

export default function ResumePage() {
  useEffect(() => {
    applyHead({
      title: TITLE,
      description: DESCRIPTION,
      canonical: `${SITE_URL}/resume`,
      robots: 'index, follow',
    })
  }, [])

  return (
    <>
      <Navbar />
      {/* Top padding clears the fixed navbar (which is ~100px tall on desktop). */}
      <main className="px-6 md:px-12 lg:px-20 pt-28 pb-20 md:pt-36 print:pt-0">
        <div className="mx-auto w-full max-w-3xl">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 print:hidden">
            <Link
              to="/"
              className="font-light transition-opacity duration-200 hover:opacity-70"
              style={{ fontSize: '13px', color: 'var(--accent)' }}
            >
              ← Back to portfolio
            </Link>
            <PrintButton />
          </div>

          <header className="mb-12">
            <h1
              style={{
                fontFamily: 'var(--font-geist-pixel-square)',
                fontSize: 'clamp(32px, 5vw, 48px)',
                lineHeight: 1.1,
                color: 'var(--foreground)',
              }}
            >
              Sancho Godinho
            </h1>
            <p
              className="mt-3"
              style={{ fontSize: '15px', color: 'var(--muted-text)', fontFamily: 'var(--font-sans)' }}
            >
              Software Developer · Cybersecurity Researcher · Open-source Contributor — Mumbai, India
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
              {CONTACT.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="transition-opacity duration-200 hover:opacity-70"
                    style={{ fontSize: '13px', color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <section className="mb-12" aria-labelledby="resume-experience">
            <h2 id="resume-experience" className="mb-6" style={LABEL}>
              Experience
            </h2>
            <div className="flex flex-col gap-8">
              {EXPERIENCE.map((item) => (
                <div key={item.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3
                      style={{
                        fontSize: '17px',
                        color: 'var(--foreground)',
                        fontFamily: 'var(--font-geist-pixel-square)',
                      }}
                    >
                      {item.role}
                      {' '}
                      <span style={{ color: 'var(--muted-text)', fontSize: '14px' }}>· {item.org}</span>
                    </h3>
                    <span style={{ fontSize: '12px', color: 'var(--muted-text)', fontFamily: 'var(--font-mono, monospace)' }}>
                      {item.period}
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--muted-text)', marginTop: '2px', fontFamily: 'var(--font-sans)' }}>
                    {item.meta}
                  </p>
                  <ul className="mt-3 flex flex-col gap-1.5" role="list">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5"
                        style={{ fontSize: '14px', color: 'var(--foreground)', lineHeight: 1.6, fontFamily: 'var(--font-sans)' }}
                      >
                        <span style={{ color: 'var(--accent)', marginTop: '2px' }} aria-hidden="true">→</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12" aria-labelledby="resume-skills">
            <h2 id="resume-skills" className="mb-5" style={LABEL}>
              Skills
            </h2>
            <dl className="flex flex-col gap-3">
              {SKILLS.map((group) => (
                <div key={group.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                  <dt style={{ fontSize: '13px', color: 'var(--muted-text)', minWidth: '180px', fontFamily: 'var(--font-mono, monospace)' }}>
                    {group.label}
                  </dt>
                  <dd style={{ fontSize: '14px', color: 'var(--foreground)', fontFamily: 'var(--font-sans)' }}>
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mb-12" aria-labelledby="resume-research">
            <h2 id="resume-research" className="mb-4" style={LABEL}>
              Security Research
            </h2>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--foreground)', fontFamily: 'var(--font-sans)' }}>
              Found and responsibly reported vulnerabilities in products by{' '}
              {RESEARCH.join(', ')}.
            </p>
          </section>

          <section aria-labelledby="resume-projects">
            <h2 id="resume-projects" className="mb-4" style={LABEL}>
              Selected Projects
            </h2>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--foreground)', fontFamily: 'var(--font-sans)' }}>
              s0 (subdomain finder), Bunserv (static server CLI), Postily, VibedIn,
              Serverbay, Encli, AOS Web, and more — see the{' '}
              <Link to="/#projects" className="underline underline-offset-2" style={{ color: 'var(--accent)' }}>
                projects section
              </Link>{' '}
              or{' '}
              <a
                href="https://github.com/sancho1952007"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
                style={{ color: 'var(--accent)' }}
              >
                GitHub
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
