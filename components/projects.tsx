'use client'

import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import SectionShell from './section-shell'
import { PROJECTS, findProject, type Project } from '@/lib/projects'
import { projectPath } from '@/lib/seo'
// Imported eagerly: framer-motion is already in the main bundle, so a lazy split
// only delayed the FIRST open (the card faded out before the modal mounted). A
// static import makes every open instant.
import ProjectModal from './project-modal'

function getVisibleCardButton(projectName: string): HTMLAnchorElement | null {
  const cards = document.querySelectorAll<HTMLAnchorElement>('a[data-project]')
  for (const card of cards) {
    if (card.dataset.project === projectName && card.offsetParent !== null) {
      return card
    }
  }
  return null
}

type ProjectCardProps = {
  project: Project
  onSelect: (project: Project, rect: DOMRect) => void
  isSelected: boolean
  /** The first card or two may be near the fold and should load eagerly. */
  eager: boolean
}

const ProjectCard = memo(function ProjectCard({
  project,
  onSelect,
  isSelected,
  eager,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let modifier-clicks and middle-clicks open the crawlable project URL.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onSelect(project, e.currentTarget.getBoundingClientRect())
  }

  return (
    <a
      data-project={project.name}
      href={projectPath(project)}
      onClick={handleClick}
      className="group relative block overflow-hidden rounded-lg cursor-pointer
                 border border-[var(--border-rule)] bg-[var(--row-hover)]
                 md:border-0 md:bg-transparent md:mb-4 md:break-inside-avoid"
      style={{
        opacity: isSelected ? 0 : 1,
        // Cross-fade the card instead of snapping, so opening smoothly hands off
        // to the growing modal and closing fades the card back in as the modal
        // shrinks onto it.
        transition: 'opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: isSelected ? 'none' : 'auto',
        color: 'inherit',
        textDecoration: 'none',
      }}
      aria-label={`${project.name} — ${project.description}`}
    >
      <div className="relative w-full overflow-hidden" style={{ backgroundColor: 'var(--border-rule)' }}>
        {!imgError ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            width={project.imageWidth}
            height={project.imageHeight}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'low'}
            decoding="async"
            onError={() => setImgError(true)}
            className="block w-full h-auto md:transition-transform md:duration-300 md:group-hover:scale-[1.02]"
          />
        ) : (
          <div
            className="w-full flex items-center justify-center"
            style={{
              aspectRatio: `${project.imageWidth} / ${project.imageHeight}`,
              backgroundColor: 'var(--row-hover)',
            }}
          >
            <span className="font-mono" style={{ fontSize: '11px', color: 'var(--muted-text)', letterSpacing: '0.08em' }}>
              {project.url.replace(/^https?:\/\//, '')}
            </span>
          </div>
        )}

        {/* Desktop hover / keyboard-focus overlay */}
        <div
          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 md:block
                     group-hover:opacity-100 group-focus-within:opacity-100"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 45%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 hidden p-4 opacity-0 transition-opacity duration-300 md:block
                     group-hover:opacity-100 group-focus-within:opacity-100"
          style={{ zIndex: 1 }}
        >
          <p style={{ fontSize: '15px', color: '#fff', fontWeight: 400, lineHeight: 1.4, marginBottom: '2px' }}>
            {project.name}
          </p>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.4 }}>
            {project.description}
          </p>
          {project.techStack?.length ? (
            <p className="font-mono" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.4, marginTop: '4px', letterSpacing: '0.04em' }}>
              {project.techStack.join(' · ')}
            </p>
          ) : null}
        </div>
      </div>

      {/* Mobile body (always visible) */}
      <div className="flex flex-col gap-1 p-4 md:hidden">
        <span className="font-light" style={{ fontSize: '15px', color: 'var(--foreground)', lineHeight: 1.4 }}>
          {project.name}
        </span>
        <p className="font-light" style={{ fontSize: '13px', color: 'var(--muted-text)', lineHeight: 1.55 }}>
          {project.description}
        </p>
        {project.techStack?.length ? (
          <span className="font-mono" style={{ fontSize: '10px', color: 'var(--muted-text)', lineHeight: 1.5, letterSpacing: '0.04em', marginTop: '4px' }}>
            {project.techStack.join(' · ')}
          </span>
        ) : null}
        <span
          className="mt-2 inline-flex items-center gap-1 font-light"
          style={{ fontSize: '12px', color: 'var(--accent)' }}
          aria-hidden="true"
        >
          {project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗
        </span>
      </div>
    </a>
  )
})

interface ProjectsProps {
  /** When on a /project/:slug route, this is the slug from the URL. */
  initialProjectSlug?: string
}

export default function Projects({ initialProjectSlug }: ProjectsProps = {}) {
  const navigate = useNavigate()
  const location = useLocation()

  // Resolve the active project from the explicit prop or the current URL.
  const slugFromUrl =
    initialProjectSlug ??
    (typeof window !== 'undefined'
      ? window.location.pathname.match(/^\/project\/(.+)$/)?.[1]
      : undefined)

  const [selectedProject, setSelectedProject] = useState<Project | null>(() =>
    findProject(slugFromUrl)
  )
  const [activeProject, setActiveProject] = useState<Project | null>(selectedProject)
  const [originRect, setOriginRect] = useState<DOMRect | null>(null)

  // A direct visit (deep link) should not animate the modal out of a card that
  // has not been seen yet.
  const isDirectVisit = useRef(
    !!initialProjectSlug ||
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/project/'))
  )

  const handleOpenProject = useCallback(
    (project: Project, rect: DOMRect) => {
      isDirectVisit.current = false
      setOriginRect(rect)
      setSelectedProject(project)
      setActiveProject(project)
      navigate('/project/' + encodeURIComponent(project.name))
    },
    [navigate]
  )

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null)
    navigate('/')
  }, [navigate])

  const handleExitComplete = useCallback(() => {
    setOriginRect(null)
    setActiveProject(null)
  }, [])

  // Keep the modal in sync with browser navigation and external URL changes.
  useEffect(() => {
    const match = location.pathname.match(/^\/project\/(.+)$/)
    const project = match ? findProject(decodeURIComponent(match[1])) : null

    if (!project) {
      // URL is no longer a project route; drop any open modal.
      setSelectedProject((prev) => (prev ? null : prev))
      return
    }

    isDirectVisit.current = false
    const button = getVisibleCardButton(project.name)
    if (button) setOriginRect(button.getBoundingClientRect())
    setSelectedProject(project)
    setActiveProject(project)
  }, [location.pathname])

  useEffect(() => {
    if (!activeProject) {
      document.body.style.overflow = 'unset'
      return
    }

    // If the card is not already in the viewport (e.g. on direct visit to
    // /project/...), scroll the page so the card is centered behind the modal.
    const button = getVisibleCardButton(activeProject.name)
    if (button) {
      const rect = button.getBoundingClientRect()
      const inView = rect.top >= 0 && rect.bottom <= (window.innerHeight || 800)
      if (!inView) {
        button.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
      }
      setOriginRect((prev) => prev ?? button.getBoundingClientRect())
    }

    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseProject()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeProject, handleCloseProject])

  const currentProject = selectedProject || activeProject

  return (
    <>
      <SectionShell id="projects" label="Projects">
        {/* One card set shared across breakpoints: a stacked column on mobile and
            a CSS-columns masonry on desktop. This renders each preview once
            instead of duplicating the markup for both layouts. */}
        <div className="flex flex-col gap-4 md:block md:columns-2 md:gap-4">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.name}
              project={project}
              onSelect={handleOpenProject}
              isSelected={selectedProject?.name === project.name}
              eager={index < 2}
            />
          ))}
        </div>

        <div className="mt-8 justify-between flex">
          <a
            href="https://github.com/sancho1952007"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-light transition-opacity duration-200 hover:opacity-60"
            style={{ fontSize: '14px', color: 'var(--accent)', textDecoration: 'none' }}
          >
            View more on GitHub ↗
          </a>

          <a
            href="https://www.sololearn.com/profile/19684449"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-light transition-opacity duration-200 hover:opacity-60"
            style={{ fontSize: '14px', color: 'var(--accent)', textDecoration: 'none' }}
          >
            View more on Sololearn ↗
          </a>
        </div>
      </SectionShell>

      {/* Rendered outside the section so the reveal transform can never create a
          containing block that breaks the modal's fixed positioning. */}
      {currentProject && (
        <ProjectModal
          project={currentProject}
          open={!!selectedProject}
          originRect={originRect}
          animateFromCard={!isDirectVisit.current}
          onClose={handleCloseProject}
          onExitComplete={handleExitComplete}
        />
      )}
    </>
  )
}
