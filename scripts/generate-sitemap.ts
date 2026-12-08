import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { PROJECTS } from '../lib/projects'
import { SITE_LAST_MODIFIED } from '../lib/build-info'

const SITE_URL = 'https://sancho.sg-app.com'
const outputFile = fileURLToPath(
  new URL('../public/sitemap.xml', import.meta.url)
)

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function entry(loc: string, lastmod: string, changefreq: string, priority: string): string {
  return [
    '  <url>',
    `    <loc>${esc(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n')
}

async function main() {
  const lastmod = SITE_LAST_MODIFIED

  const entries = [
    entry(`${SITE_URL}/`, lastmod, 'weekly', '1'),
    entry(`${SITE_URL}/resume`, lastmod, 'monthly', '0.7'),
    ...PROJECTS.map((project) =>
      entry(
        `${SITE_URL}/project/${encodeURIComponent(project.name)}`,
        lastmod,
        'monthly',
        '0.8'
      )
    ),
  ].join('\n')

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n')

  await writeFile(outputFile, xml, 'utf8')
  console.log(`Generated sitemap.xml with ${PROJECTS.length + 2} URLs`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
