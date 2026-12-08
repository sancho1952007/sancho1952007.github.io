/**
 * Minimal client-side document-head manager. In the Next.js version this was
 * handled by the `metadata` export; in a SPA we set the same tags imperatively
 * per route so titles, descriptions, canonicals, social previews and JSON-LD
 * stay correct for the crawlable project pages.
 */

type MetaTag = { name?: string; property?: string; content: string }

function upsertMeta(tag: MetaTag) {
  const attr = tag.name ? 'name' : 'property'
  const key = tag.name ?? tag.property!
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', tag.content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export type HeadConfig = {
  title: string
  description?: string
  canonical?: string
  image?: string
  robots?: string
  /** JSON-LD graph to inject (replaces any previous route JSON-LD). */
  jsonLd?: string
}

const JSON_LD_ATTR = 'data-route-jsonld'

export function applyHead(config: HeadConfig) {
  document.title = config.title

  upsertMeta({ property: 'og:title', content: config.title })
  upsertMeta({ name: 'twitter:title', content: config.title })

  if (config.description) {
    upsertMeta({ name: 'description', content: config.description })
    upsertMeta({ property: 'og:description', content: config.description })
    upsertMeta({ name: 'twitter:description', content: config.description })
  }

  if (config.canonical) {
    upsertLink('canonical', config.canonical)
    upsertMeta({ property: 'og:url', content: config.canonical })
  }

  if (config.image) {
    upsertMeta({ property: 'og:image', content: config.image })
    upsertMeta({ name: 'twitter:image', content: config.image })
  }

  upsertMeta({ name: 'robots', content: config.robots ?? 'index, follow' })

  // Replace any route-specific JSON-LD from a previous navigation.
  document.head.querySelectorAll(`script[${JSON_LD_ATTR}]`).forEach((n) => n.remove())
  if (config.jsonLd) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.setAttribute(JSON_LD_ATTR, '')
    script.textContent = config.jsonLd
    document.head.appendChild(script)
  }
}
