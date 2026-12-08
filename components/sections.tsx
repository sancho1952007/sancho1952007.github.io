import SectionShell, { RULE_STYLE } from './section-shell'
import { MONO_LABEL } from '@/lib/styles'
import { PROJECTS } from '@/lib/projects'
import { SITE_LAST_MODIFIED } from '@/lib/seo'
export { default as WorkExperience } from './work-experience'
export { default as Security } from './security'

// ─── Shared bits ────────────────────────────────────────────────────────────

const BODY_FONT = 'var(--font-sans)'

function ArrowItem({ children }: { children: React.ReactNode }) {
  return (
    <li
      className="flex items-start gap-3 font-light"
      style={{ fontSize: '15px', color: 'var(--foreground)', lineHeight: 1.65, fontFamily: BODY_FONT }}
    >
      <span style={{ color: 'var(--accent)', marginTop: '2px' }} aria-hidden="true">→</span>
      <span>{children}</span>
    </li>
  )
}

// ─── About ──────────────────────────────────────────────────────────────────

const FOCUSES = [
  'Exploring various systems and integrations',
  'Contributing to open-source projects',
  'Researching web security and vulnerabilities',
  'Building practical developer tools and utilities',
]

export function About() {
  return (
    <SectionShell id="about" label="About">
      <div className="flex flex-col gap-9">
        <p
          style={{
            fontSize: '17px',
            lineHeight: 1.75,
            color: 'var(--foreground)',
            maxWidth: '58ch',
            fontFamily: BODY_FONT,
          }}
        >
          I&apos;m a developer who likes building new things and learning constantly.
          Whether it&apos;s a practical tool or a fun experiment, I enjoy bringing ideas to
          life through code. My work spans software development, security research,
          open-source contributions, and DevOps — with a focus on tools that are useful and
          accessible. I bring cybersecurity expertise to both building and deploying
          applications securely.
        </p>

        <div>
          <p style={{ ...MONO_LABEL, marginBottom: '14px' }}>Currently focused on</p>
          <ul className="flex flex-col gap-2" role="list">
            {FOCUSES.map((item) => (
              <ArrowItem key={item}>{item}</ArrowItem>
            ))}
          </ul>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--muted-text)', lineHeight: 1.7, fontFamily: BODY_FONT }}>
          Active open-source contributor to{' '}
          <a
            href="https://github.com/sancho1952007"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity duration-200 hover:opacity-60 underline underline-offset-2"
            style={{ color: 'var(--accent)', textDecorationColor: 'var(--border-rule)' }}
          >
            Dodo Payments, Dokploy, Elysia.js, and more ↗
          </a>
        </p>
      </div>
    </SectionShell>
  )
}

// ─── Skills ─────────────────────────────────────────────────────────────────

const SKILLS: { level: string; items: string[] }[] = [
  {
    level: 'Expert',
    items: ['Bun', 'Node.js', 'Socket.io', 'HTML', 'CSS', 'JavaScript', 'Tailscale', 'Server Management', 'Infrastructure Optimization', 'Server Security'],
  },
  {
    level: 'Proficient',
    items: ['React', 'Expo', 'Python', 'Bash', 'MongoDB', 'Docker', 'UFW'],
  },
]

const PRACTICES = [
  'RESTful API Design',
  'WebSocket Communication',
  'Security Best Practices',
  'Git & Version Control',
  'Responsive Web Design',
  'Performance Optimization',
]

/** Projects that list a given technology, used to show where a skill is proven. */
function projectsUsing(tech: string): string[] {
  const needle = tech.toLowerCase()
  return PROJECTS.filter((project) =>
    project.techStack?.some((item) => item.toLowerCase() === needle)
  ).map((project) => project.name)
}

function SkillGroup({ level, items, muted }: { level: string; items: string[]; muted?: boolean }) {
  return (
    <div>
      <p style={{ ...MONO_LABEL, marginBottom: '10px' }}>{level}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const usedIn = projectsUsing(item)
          return (
            <span
              key={item}
              className="inline-flex items-baseline gap-1.5 font-light"
              style={{
                fontSize: '14px',
                color: muted ? 'var(--muted-text)' : 'var(--foreground)',
                border: '1px solid var(--border-rule)',
                borderRadius: '4px',
                padding: '3px 10px',
                lineHeight: 1.6,
                fontFamily: BODY_FONT,
              }}
            >
              {item}
              {usedIn.length > 0 && !muted ? (
                <span
                  className="font-mono"
                  style={{ fontSize: '10px', color: 'var(--muted-text)', letterSpacing: '0.02em' }}
                  title={`Used in ${usedIn.join(', ')}`}
                >
                  · {usedIn.slice(0, 2).join(', ')}
                </span>
              ) : null}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <SectionShell id="skills" label="Skills">
      <div className="flex flex-col gap-8">
        {SKILLS.map((group) => (
          <SkillGroup key={group.level} level={group.level} items={group.items} />
        ))}
        <SkillGroup level="Practices" items={PRACTICES} muted />
        <p style={{ fontSize: '12px', color: 'var(--muted-text)', lineHeight: 1.6, fontFamily: BODY_FONT }}>
          A few chips note where a technology is used in the projects below.
        </p>
      </div>
    </SectionShell>
  )
}

// ─── Footer ─────────────────────────────────────────────────────────────────

const COPYRIGHT_YEAR = new Date().getFullYear()

const FOOTER_LINKS = [
  { label: 'GitHub', href: 'https://github.com/sancho1952007' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sancho-godinho/' },
  { label: 'HackerOne', href: 'https://hackerone.com/sancho-godinho?type=user' },
  { label: 'Email', href: 'mailto:sancho@sg-app.com' },
  { label: 'Résumé', href: '/resume' },
]

function formatUpdated(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function Footer() {
  const updated = formatUpdated(SITE_LAST_MODIFIED)
  return (
    <footer className="px-6 md:px-12 lg:px-20 pb-12" aria-label="Footer">
      <div className="max-w-5xl mx-auto w-full">
        <hr style={RULE_STYLE} />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="font-light transition-opacity duration-200 hover:opacity-60"
                style={{ fontSize: '13px', color: 'var(--muted-text)', fontFamily: BODY_FONT }}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {updated ? (
              <span
                className="font-mono"
                style={{ fontSize: '11px', color: 'var(--muted-text)', letterSpacing: '0.04em' }}
              >
                Last updated {updated}
              </span>
            ) : null}
            <a
              href="#hero"
              className="font-light transition-opacity duration-200 hover:opacity-60"
              style={{ fontSize: '13px', color: 'var(--accent)', fontFamily: BODY_FONT }}
            >
              Back to top ↑
            </a>
          </div>
        </div>
        <p
          className="font-light mt-6"
          style={{ fontSize: '12px', color: 'var(--muted-text)', fontFamily: BODY_FONT }}
        >
          &copy; Sancho Godinho · {COPYRIGHT_YEAR}
        </p>
      </div>
    </footer>
  )
}
