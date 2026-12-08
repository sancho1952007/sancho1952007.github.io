import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col justify-center min-h-screen px-6 md:px-12 lg:px-20"
      aria-label="Hero"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Layout: stacked on mobile (image top), side-by-side on large screens */}
        <div className="flex flex-col lg:flex-row-reverse lg:items-center lg:justify-between gap-8 lg:gap-12">

          {/* Avatar with textured background */}
          <div className="flex justify-start lg:justify-end shrink-0">
            <div
              className="avatar-background"
              style={{
                width: 'clamp(180px, 22vw, 240px)',
                height: 'clamp(180px, 22vw, 240px)',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '1px solid var(--border-rule)',
              }}
            >
              <picture style={{ display: 'block', width: '100%', height: '100%' }}>
                <source srcSet="/pfp-400px.avif" type="image/avif" />
                <source srcSet="/pfp-400px.webp" type="image/webp" />
                <img
                  src="/pfp-400px.png"
                  alt="Sketch portrait of Sancho Godinho"
                  width={400}
                  height={400}
                  draggable={false}
                  fetchPriority="high"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </picture>
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col">
            <p className="text-muted-text mb-2" style={{ fontSize: '14px' }}>
              Hi, I&apos;m
            </p>
            <h1
              className="text-balance leading-none mb-5"
              style={{
                fontFamily: 'var(--font-geist-pixel-square)',
                fontSize: 'clamp(44px, 8vw, 80px)',
                color: 'var(--foreground)',
                letterSpacing: '-0.01em',
              }}
            >
              Sancho Godinho
            </h1>

            <p
              className="font-light tracking-wide mb-5"
              style={{ fontSize: '15px', color: 'var(--muted-text)', letterSpacing: '0.02em' }}
            >
              Programmer&nbsp;&nbsp;·&nbsp;&nbsp;Security Researcher&nbsp;&nbsp;·&nbsp;&nbsp;Tech Enthusiast
            </p>

            <p
              className="font-light mb-7 max-w-[46ch]"
              style={{
                fontSize: '16px',
                lineHeight: 1.7,
                color: 'var(--foreground)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              I build developer tools, secure applications, and the infrastructure that
              runs them. From CLIs and bots to full web platforms.
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-70 rounded-md"
                style={{
                  fontSize: '14px',
                  color: 'var(--background)',
                  backgroundColor: 'var(--accent)',
                  padding: '10px 18px',
                  minHeight: '44px',
                  fontFamily: 'var(--font-geist-pixel-square)',
                }}
              >
                See my work
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-70"
                style={{ fontSize: '14px', color: 'var(--accent)', minHeight: '44px' }}
              >
                Get in touch
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="https://hackerone.com/sancho-godinho?type=user"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-70"
                style={{ fontSize: '14px', color: 'var(--accent)', minHeight: '44px' }}
              >
                Invite on HackerOne
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
