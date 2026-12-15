import { useEffect } from 'react'
import { buildPageMeta, buildStructuredData } from './site'

// Route-level SEO for the client-rendered app: keeps the document title, meta
// description, canonical URL, Open Graph/Twitter tags, robots directive and
// JSON-LD in sync with the active view. Build-time prerendering writes the
// same values into the static HTML for crawlers that do not execute JS.

function upsertMeta(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }

  tag.setAttribute('content', content)
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]')

  if (!href) {
    link?.remove()
    return
  }

  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }

  link.setAttribute('href', href)
}

function upsertJsonLd(data) {
  let script = document.getElementById('page-jsonld')

  if (!script) {
    script = document.createElement('script')
    script.id = 'page-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }

  script.textContent = JSON.stringify(data)
}

/**
 * Update all per-route SEO tags. Pass plain values only; the effect re-runs
 * whenever a value changes (for example when a Pokémon payload arrives).
 */
export function usePageMeta({
  title,
  description,
  path = '/home',
  noindex = false,
  pageType = 'WebPage',
  aboutName,
} = {}) {
  useEffect(() => {
    const meta = buildPageMeta({
      title,
      description,
      path,
      noindex,
      socialType: pageType === 'TechArticle' ? 'article' : 'website',
    })

    document.title = meta.title
    upsertMeta('name', 'description', meta.description)
    upsertMeta('name', 'robots', meta.robots)
    upsertMeta('name', 'googlebot', meta.robots)
    upsertMeta('name', 'bingbot', meta.robots)
    upsertMeta('property', 'og:title', meta.title)
    upsertMeta('property', 'og:description', meta.description)
    upsertMeta('property', 'og:url', meta.url)
    upsertMeta('property', 'og:type', meta.socialType)
    upsertMeta('name', 'twitter:title', meta.title)
    upsertMeta('name', 'twitter:description', meta.description)
    upsertCanonical(meta.canonical)
    upsertJsonLd(
      buildStructuredData({ title, description, path, pageType, aboutName }),
    )
  }, [title, description, path, noindex, pageType, aboutName])
}

export default usePageMeta
