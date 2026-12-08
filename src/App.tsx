import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import HomePage from './routes/HomePage'
import ResumePage from './routes/ResumePage'
import NotFoundPage from './routes/NotFoundPage'
import { applyHead } from '@/lib/head'
import {
  HOME_STRUCTURED_DATA,
  SITE_DESCRIPTION,
  SITE_STRUCTURED_DATA,
  SITE_TITLE,
} from '@/lib/seo'
import { findProject } from '@/lib/projects'
import {
  projectImageUrl,
  projectMetaDescription,
  projectStructuredData,
  projectUrl,
} from '@/lib/seo'

const HOME_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
const PROJECT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

/**
 * A single route element renders every homepage-ish URL ("/", "/project",
 * "/project/:slug"). Keeping the Shell mounted across those navigations is what
 * lets opening a project animate the modal out of its card in place, exactly
 * like the original pushState implementation — while /resume is a separate
 * route.
 */
function HomeShell() {
  const location = useLocation()
  const navigate = useNavigate()

  const projectSlug = location.pathname.match(/^\/project\/(.+)$/)?.[1]
  const project = findProject(projectSlug ? decodeURIComponent(projectSlug) : undefined)

  const isHome = location.pathname === '/'
  const isProjectIndex = location.pathname === '/project' || location.pathname === '/project/'
  const isProject = !!projectSlug

  const isKnown = isHome || isProjectIndex || isProject
  const notFound = isProject && !project

  // /project (index) redirects to the projects section on the homepage.
  useEffect(() => {
    if (isProjectIndex) navigate('/#projects', { replace: true })
  }, [isProjectIndex, navigate])

  // Keep the document head in sync with the current route.
  useEffect(() => {
    if (notFound) {
      applyHead({ title: 'Project | Sancho Godinho', robots: 'noindex, follow' })
      return
    }
    if (isProject && project) {
      applyHead({
        title: `${project.name} | Sancho Godinho`,
        description: projectMetaDescription(project),
        canonical: projectUrl(project),
        image: projectImageUrl(project),
        robots: PROJECT_ROBOTS,
        jsonLd: projectStructuredData(project),
      })
      return
    }
    applyHead({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      canonical: 'https://sancho.sg-app.com/',
      robots: HOME_ROBOTS,
      jsonLd: HOME_STRUCTURED_DATA,
    })
  }, [isProject, project, notFound])

  if (!isKnown || notFound) return <NotFoundPage />

  // Direct deep links skip the preloader and open the project immediately.
  return <HomePage initialProjectSlug={projectSlug} skipPreloader={isProject} />
}

/**
 * The base page a URL belongs to. Project detail URLs ("/project/:slug") are an
 * in-page modal over the homepage, so they share the "/" base.
 */
function basePath(pathname: string): string {
  return pathname.startsWith('/project') ? '/' : pathname
}

/**
 * Hash-aware scrolling that only fires on real page changes.
 *
 * Opening or closing the project modal swaps between "/" and "/project/:slug"
 * but keeps the same base page — those transitions must preserve the current
 * scroll position (the modal animates in place over the cards). Scrolling to the
 * top is reserved for actual navigations between pages (e.g. "/" ↔ "/resume").
 */
function ScrollManager() {
  const location = useLocation()
  const prev = useRef({ base: basePath(location.pathname), hash: location.hash })

  useEffect(() => {
    const base = basePath(location.pathname)
    const previous = prev.current
    prev.current = { base, hash: location.hash }

    const isProjectRoute = location.pathname.startsWith('/project')

    // Same base page and no hash change → this is an open/close of the project
    // modal (or any in-page update). Keep the scroll position exactly as is.
    if (base === previous.base && !location.hash && !previous.hash) return

    // Never run scroll reset while a project route is showing; the modal owns
    // its own positioning and the page underneath must not move.
    if (isProjectRoute) return

    if (location.hash) {
      const id = location.hash.slice(1)
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location.pathname, location.hash])

  return null
}

export default function App() {
  // Site-wide identity graph (Person, WebSite, employer) on every page.
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute('data-site-jsonld', '')
    script.textContent = SITE_STRUCTURED_DATA
    document.head.appendChild(script)
    return () => script.remove()
  }, [])

  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/*" element={<HomeShell />} />
      </Routes>
    </>
  )
}
