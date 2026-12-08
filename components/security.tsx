import SectionShell from './section-shell'
import { MONO_LABEL } from '@/lib/styles'

/**
 * Responsible-disclosure record. Only organizations and product pages that are
 * already stated elsewhere on the site are listed — no CVE ids, severities,
 * bounty amounts, or awards are claimed.
 */
const DISCLOSURES = [
  { name: 'Amazon', area: 'Web application security', href: 'https://www.amazon.com/' },
  { name: 'LemonSqueezy', area: 'Payments / web platform', href: 'https://www.lemonsqueezy.com' },
  { name: 'Dodo Payments', area: 'Payments / web platform', href: 'https://dodopayments.com' },
  { name: 'Crazy Games', area: 'Web platform', href: 'https://www.crazygames.com' },
  { name: 'Smash Karts', area: 'Browser game', href: 'https://tall.team/games' },
  { name: 'Codesphere', area: 'Developer platform', href: 'https://codesphere.com/' },
]

const APPROACH = [
  'Reconnaissance across public surfaces and integrations.',
  'Manual testing of authentication, authorization, and data handling.',
  'Reproducible proof-of-concept and a clear write-up.',
  'Coordinated, responsible disclosure to the affected team.',
]

export default function Security() {
  return (
    <SectionShell id="security" label="Security">
      <div className="flex flex-col gap-9">
        <div>
          <h3
            className="text-xl md:text-2xl font-normal tracking-tight mb-2"
            style={{ fontFamily: 'var(--font-geist-pixel-square)', color: 'var(--foreground)' }}
          >
            Security Research
          </h3>
          <p
            className="font-light"
            style={{
              fontSize: '15px',
              color: 'var(--muted-text)',
              lineHeight: 1.7,
              maxWidth: '56ch',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Alongside building software, I research and responsibly report web security
            issues. These are the organizations whose products I&apos;ve found and
            reported vulnerabilities in.
          </p>
        </div>

        <ul className="flex flex-col" role="list">
          {DISCLOSURES.map((item, index) => (
            <li
              key={item.name}
              className="flex items-center justify-between gap-4 py-3"
              style={{
                borderTop: '1px dashed var(--border-rule)',
                borderBottom:
                  index === DISCLOSURES.length - 1 ? '1px dashed var(--border-rule)' : undefined,
              }}
            >
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-light transition-opacity duration-200 hover:opacity-60"
                style={{ fontSize: '15px', color: 'var(--foreground)', fontFamily: 'var(--font-sans)' }}
              >
                {item.name}
              </a>
              <span
                className="font-mono text-right"
                style={{ fontSize: '11px', color: 'var(--muted-text)', letterSpacing: '0.04em' }}
              >
                {item.area}
              </span>
            </li>
          ))}
        </ul>

        <div>
          <p style={{ ...MONO_LABEL, marginBottom: '12px' }}>How I report</p>
          <ul className="flex flex-col gap-2" role="list">
            {APPROACH.map((step) => (
              <li
                key={step}
                className="flex items-start gap-3 font-light"
                style={{ fontSize: '15px', color: 'var(--foreground)', lineHeight: 1.6, fontFamily: 'var(--font-sans)' }}
              >
                <span style={{ color: 'var(--accent)', marginTop: '2px' }} aria-hidden="true">→</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <p
          style={{
            fontSize: '13px',
            color: 'var(--muted-text)',
            lineHeight: 1.7,
            fontFamily: 'var(--font-sans)',
          }}
        >
          Security researchers and teams: for coordination,{' '}
          <a
            href="mailto:sancho@sg-app.com"
            className="underline underline-offset-2 transition-opacity duration-200 hover:opacity-70"
            style={{ color: 'var(--accent)', textDecorationColor: 'var(--border-rule)' }}
          >
            email me
          </a>{' '}
          or reach out on{' '}
          <a
            href="https://hackerone.com/sancho-godinho?type=user"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity duration-200 hover:opacity-70"
            style={{ color: 'var(--accent)', textDecorationColor: 'var(--border-rule)' }}
          >
            HackerOne
          </a>
          .
        </p>
      </div>
    </SectionShell>
  )
}
