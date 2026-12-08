import { join, normalize, sep } from 'node:path'

const BASE_DIR = normalize(join(import.meta.dir, 'dist'))
const PORT = Number(process.env.PORT) || 3000
const SITE_URL = process.env.SITE_URL || 'https://sancho.sg-app.com'

const HTML_CACHE = 'public, max-age=0, must-revalidate'
const IMMUTABLE_CACHE = 'public, max-age=31536000, immutable'
const ASSET_CACHE = 'public, max-age=604800'

function cacheControl(pathname) {
    if (pathname.startsWith('/assets/')) return IMMUTABLE_CACHE
    if (
        pathname.endsWith('.md') ||
        pathname.endsWith('.txt') ||
        pathname.endsWith('.xml') ||
        pathname.endsWith('.html')
    ) return HTML_CACHE
    return ASSET_CACHE
}

function contentType(file, pathname) {
    if (pathname.endsWith('.md')) return 'text/markdown; charset=utf-8'
    if (pathname.endsWith('.txt')) return 'text/plain; charset=utf-8'
    return file.type || 'application/octet-stream'
}

function resolvePath(pathname) {
    const filePath = normalize(join(BASE_DIR, pathname))
    if (filePath !== BASE_DIR && !filePath.startsWith(BASE_DIR + sep)) return null
    return filePath
}

async function findStaticFile(pathname) {
    const filePath = resolvePath(pathname)
    if (!filePath) return null

    const file = Bun.file(filePath)
    if (await file.exists()) {
        return { file, pathname }
    }

    return null
}

// Markdown files are duplicate representations of HTML pages. A canonical
// Link header keeps search engines on the HTML URL while AI agents can still
// read the Markdown source.
function markdownCanonical(pathname) {
    if (pathname === '/markdown/index.md') return `${SITE_URL}/`

    const project = pathname.match(/^\/markdown\/project\/(.+)\.md$/)
    if (!project) return null

    return `${SITE_URL}/project/${encodeURIComponent(project[1])}`
}

function staticResponse(file, pathname, status = 200) {
    const headers = {
        'Content-Type': contentType(file, pathname),
        'Cache-Control': cacheControl(pathname),
        'Content-Language': 'en',
        'X-Content-Type-Options': 'nosniff',
    }

    if (pathname.endsWith('.md')) {
        const canonical = markdownCanonical(pathname)
        if (canonical) headers.Link = `<${canonical}>; rel="canonical"`
    }

    return new Response(file, { status, headers })
}

function notFound() {
    return new Response('Not Found', {
        status: 404,
        headers: {
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
        },
    })
}

Bun.serve({
    port: PORT,
    async fetch(req) {
        const url = new URL(req.url)

        let pathname
        try {
            pathname = decodeURIComponent(url.pathname)
        } catch {
            return new Response('Bad Request', { status: 400 })
        }

        if (pathname === '/') pathname = '/index.html'

        // Clean Markdown entry point.
        if (pathname === '/markdown' || pathname === '/markdown/') {
            return Response.redirect(`${url.origin}/markdown/index.md`, 302)
        }

        // /project is an index of the projects section on the homepage.
        if (pathname === '/project' || pathname === '/project/') {
            return Response.redirect(`${url.origin}/#projects`, 301)
        }

        // Serve a real file when it exists (assets, images, fonts, .md, .xml…).
        const found = await findStaticFile(pathname)
        if (found) {
            return staticResponse(found.file, found.pathname)
        }

        // SPA fallback: any other path is a client-side route (e.g.
        // /project/s0, /resume) and must return index.html with 200 so the
        // React Router app can render it. Asset-like requests get a real 404.
        const looksLikeAsset = /\.[a-z0-9]+$/i.test(pathname)
        if (looksLikeAsset) {
            return notFound()
        }

        const index = Bun.file(`${BASE_DIR}/index.html`)
        if (await index.exists()) {
            return new Response(index, {
                status: 200,
                headers: {
                    'Content-Type': 'text/html; charset=utf-8',
                    'Cache-Control': HTML_CACHE,
                    'Content-Language': 'en',
                    'X-Content-Type-Options': 'nosniff',
                },
            })
        }

        return notFound()
    },
})
