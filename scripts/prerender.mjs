// Build-time static prerendering + per-route SEO tags.
//
// Runs after the client build (dist/index.html) and the SSR build
// (dist-ssr/entry-server.js). It renders /home, /wiki, /404 and a curated set
// of popular Pokémon entries to real HTML documents with route-specific
// title/description/canonical/OG/Twitter tags and JSON-LD, so search engines
// that do not execute JavaScript still receive complete, indexable content.
//
// Output layout (Vercel cleanUrls is off so the Google verification .html file
// is served with HTTP 200; clean URLs are therefore real extensionless copies):
//   dist/home + dist/home.html                 -> /home
//   dist/wiki + dist/wiki.html                 -> /wiki
//   dist/404.html                              -> unmatched paths (HTTP 404)
//   dist/pokemon/<name> (+ .html)              -> /pokemon/<name> (prerendered)
//   dist/detail.html                           -> SPA fallback for other Pokémon
//   dist/index.html                            -> / (client redirects to /home)

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  DETAIL_DESCRIPTION_FALLBACK,
  HOME_DESCRIPTION,
  POPULAR_POKEMON,
  ROBOTS_INDEX,
  SITE_NAME,
  SITE_URL,
  WIKI_DESCRIPTION,
  WIKI_TITLE,
  buildPageMeta,
  buildPokemonMeta,
  buildStructuredData,
} from '../src/seo/site.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const API_BASE = 'https://pokeapi.co/api/v2'

const { render } = await import(
  pathToFileURL(path.join(rootDir, 'dist-ssr', 'entry-server.js')).href
)

const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const capitalize = (value = '') =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : ''

const formatName = (value = '') =>
  value.split('-').filter(Boolean).map(capitalize).join(' ')

function replaceOnce(html, pattern, replacement, label) {
  const regex =
    typeof pattern === 'string'
      ? new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      : pattern

  if (!regex.test(html)) {
    throw new Error(`Prerender template is missing: ${label}`)
  }
  return html.replace(regex, replacement)
}

function replaceMeta(html, attribute, key, content) {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`, 'i')
  return replaceOnce(
    html,
    pattern,
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`,
    `meta ${attribute}="${key}"`,
  )
}

function replaceCanonical(html, href) {
  const pattern = /<link\s+rel="canonical"[^>]*>/i
  return html.replace(pattern, href ? `<link rel="canonical" href="${escapeHtml(href)}" />` : '')
}

function replaceJsonLd(html, data) {
  const pattern = /<script[^>]*id="page-jsonld"[^>]*>[\s\S]*?<\/script>/i
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return replaceOnce(
    html,
    pattern,
    `<script type="application/ld+json" id="page-jsonld">${json}</script>`,
    'page-jsonld script',
  )
}

/**
 * Inject SSR markup/styles, route metadata and optional body scripts into the
 * Vite HTML template. The statically rendered root is replaced by createRoot
 * on the client, so no hydration mismatch is possible.
 */
function buildDocument(
  baseTemplate,
  { html, styles = '', meta, jsonLd, robots, bodyScripts = '' },
) {
  let doc = baseTemplate
  const robotsDirective = robots ?? meta.robots

  doc = replaceOnce(
    doc,
    '<div id="root"></div>',
    `<div id="root">${html}</div>`,
    '#root container',
  )

  if (styles) {
    doc = replaceOnce(doc, '</head>', `${styles}\n  </head>`, '</head>')
  }

  doc = replaceOnce(doc, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`, 'title')
  doc = replaceMeta(doc, 'name', 'description', meta.description)
  doc = replaceMeta(doc, 'name', 'robots', robotsDirective)
  doc = replaceMeta(doc, 'name', 'googlebot', robotsDirective)
  doc = replaceMeta(doc, 'name', 'bingbot', robotsDirective)
  doc = replaceMeta(doc, 'property', 'og:title', meta.title)
  doc = replaceMeta(doc, 'property', 'og:description', meta.description)
  doc = replaceMeta(doc, 'property', 'og:url', meta.url)
  doc = replaceMeta(doc, 'property', 'og:type', meta.socialType)
  doc = replaceMeta(doc, 'name', 'twitter:title', meta.title)
  doc = replaceMeta(doc, 'name', 'twitter:description', meta.description)
  doc = replaceCanonical(doc, meta.canonical)
  doc = replaceJsonLd(doc, jsonLd)

  if (bodyScripts) {
    doc = replaceOnce(doc, '</body>', `${bodyScripts}\n  </body>`, '</body>')
  }

  return doc
}

function buildMetaFor(input) {
  return buildPageMeta({
    ...input,
    socialType: input.pageType === 'TechArticle' || input.pageType === 'BlogPosting' ? 'article' : 'website',
  })
}

// Keep only the fields the detail view renders. This keeps the embedded JSON
// payload small while preserving everything the UI needs for the first paint.
function pruneDetailData(pokemon, species) {
  const seenMoves = new Set()
  const moves = []

  for (const entry of pokemon.moves ?? []) {
    const moveName = entry?.move?.name
    if (moveName && !seenMoves.has(moveName)) {
      seenMoves.add(moveName)
      moves.push({ move: { name: moveName } })
    }
  }

  const pruneNamed = (value) => (value?.name ? { name: value.name } : null)
  const englishEntries = (items = [], field) =>
    items
      .filter((item) => item?.language?.name === 'en')
      .map((item) => ({
        language: { name: 'en' },
        [field]: item[field],
      }))

  return {
    pokemon: {
      id: pokemon.id,
      name: pokemon.name,
      height: pokemon.height,
      weight: pokemon.weight,
      base_experience: pokemon.base_experience ?? null,
      types: (pokemon.types ?? []).map((entry) => ({
        slot: entry.slot,
        type: { name: entry.type?.name },
      })),
      stats: (pokemon.stats ?? []).map((entry) => ({
        base_stat: entry.base_stat,
        stat: { name: entry.stat?.name },
      })),
      abilities: (pokemon.abilities ?? []).map((entry) => ({
        slot: entry.slot,
        is_hidden: Boolean(entry.is_hidden),
        ability: { name: entry.ability?.name },
      })),
      moves,
    },
    species: {
      name: species.name,
      genera: englishEntries(species.genera, 'genus'),
      flavor_text_entries: englishEntries(
        species.flavor_text_entries,
        'flavor_text',
      ),
      base_happiness: species.base_happiness ?? null,
      capture_rate: species.capture_rate ?? null,
      is_baby: Boolean(species.is_baby),
      is_legendary: Boolean(species.is_legendary),
      is_mythical: Boolean(species.is_mythical),
      color: pruneNamed(species.color),
      growth_rate: pruneNamed(species.growth_rate),
      habitat: pruneNamed(species.habitat),
      shape: pruneNamed(species.shape),
      generation: pruneNamed(species.generation),
    },
  }
}

async function fetchPokemonPair(slug) {
  const options = {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(20000),
  }

  const [pokemonResponse, speciesResponse] = await Promise.all([
    fetch(`${API_BASE}/pokemon/${slug}`, options),
    fetch(`${API_BASE}/pokemon-species/${slug}`, options),
  ])

  if (!pokemonResponse.ok || !speciesResponse.ok) {
    throw new Error(
      `PokéAPI responded with HTTP ${pokemonResponse.status}/${speciesResponse.status}`,
    )
  }

  const [pokemon, species] = await Promise.all([
    pokemonResponse.json(),
    speciesResponse.json(),
  ])

  return { pokemon, species }
}

async function prerenderPokemon(slug) {
  try {
    const { pokemon, species } = await fetchPokemonPair(slug)
    const data = pruneDetailData(pokemon, species)
    const initialResult = { name: slug, data, error: '' }
    const { html, styles } = render(`/pokemon/${slug}`, { initialResult })

    const displayName = formatName(pokemon.name)
    const genus = data.species.genera[0]?.genus ?? ''
    const metaInput = buildPokemonMeta({
      slug: pokemon.name,
      displayName,
      genus,
    })
    const meta = buildMetaFor(metaInput)
    const jsonLd = buildStructuredData(metaInput)

    // Embedded payload lets the client show the entry immediately instead of
    // flashing a loading panel and refetching on first paint.
    const payload = JSON.stringify({ name: slug, data }).replace(/</g, '\\u003c')
    const bodyScripts = `<script id="__POKEMON_PREFETCH__" type="application/json">${payload}</script>`

    const doc = buildDocument(template, {
      html,
      styles,
      meta,
      jsonLd,
      bodyScripts,
    })

    await mkdir(path.join(distDir, 'pokemon'), { recursive: true })
    await writePage(path.join(distDir, 'pokemon', slug), doc)
    return true
  } catch (error) {
    console.warn(`[prerender] skipped /pokemon/${slug}: ${error.message}`)
    return false
  }
}

// Run async workers with a fixed concurrency so PokéAPI is not flooded.
// Write both `<name>.html` and the extensionless `<name>` copy. Vercel serves
// the extensionless file directly at the clean URL while the .html variant
// remains available for other hosts and direct file inspection.
async function writePage(basePath, doc) {
  await writeFile(`${basePath}.html`, doc, 'utf8')
  await writeFile(basePath, doc, 'utf8')
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length)
  let nextIndex = 0

  async function run() {
    while (nextIndex < items.length) {
      const current = nextIndex
      nextIndex += 1
      results[current] = await worker(items[current])
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    () => run(),
  )
  await Promise.all(workers)
  return results
}

async function main() {
  // /home — the Pokédex index shell with static internal links.
  const homeInput = {
    description: HOME_DESCRIPTION,
    path: '/home',
    pageType: 'CollectionPage',
    aboutName: 'Pokémon National Pokédex',
  }
  const home = render('/home')
  await writePage(
    path.join(distDir, 'home'),
    buildDocument(template, {
      html: home.html,
      styles: home.styles,
      meta: buildMetaFor(homeInput),
      jsonLd: buildStructuredData(homeInput),
    }),
  )

  // /wiki — fully static documentation, the strongest indexable content.
  const wikiInput = {
    title: WIKI_TITLE,
    description: WIKI_DESCRIPTION,
    path: '/wiki',
    pageType: 'TechArticle',
    aboutName: 'PokéAPI and the Pokémon Wiki',
  }
  const wiki = render('/wiki')
  await writePage(
    path.join(distDir, 'wiki'),
    buildDocument(template, {
      html: wiki.html,
      styles: wiki.styles,
      meta: buildMetaFor(wikiInput),
      jsonLd: buildStructuredData(wikiInput),
    }),
  )

  // 404 — Vercel serves this file with a real HTTP 404 status.
  const notFoundInput = {
    title: 'Page not found',
    description:
      'The requested page does not exist on Pokémon Wiki. Return to the Pokédex index or read the documentation.',
    path: '/404',
    noindex: true,
    pageType: 'WebPage',
  }
  const notFound = render('/404')
  await writeFile(
    path.join(distDir, '404.html'),
    buildDocument(template, {
      html: notFound.html,
      styles: notFound.styles,
      meta: buildMetaFor(notFoundInput),
      jsonLd: buildStructuredData(notFoundInput),
    }),
    'utf8',
  )

  // SPA shell for non-prerendered Pokémon detail routes (about 1,290 entries).
  // It stays indexable with generic metadata; once the bundle runs, the route
  // hook writes the real title, description, canonical, JSON-LD and switches
  // unknown slugs to noindex. Only the 62 curated entries above are prerendered.
  await writeFile(
    path.join(distDir, 'detail.html'),
    buildDocument(template, {
      html: '',
      meta: {
        title: `Pokédex Entry — Stats, Abilities & Moves · ${SITE_NAME}`,
        description: DETAIL_DESCRIPTION_FALLBACK,
        url: `${SITE_URL}/`,
        canonical: '',
        robots: ROBOTS_INDEX,
        socialType: 'website',
      },
      jsonLd: buildStructuredData({ omitPage: true }),
    }),
    'utf8',
  )

  // Curated popular Pokémon pages with full static content + embedded payload.
  const flags = await mapLimit(POPULAR_POKEMON, 5, prerenderPokemon)
  const renderedPokemon = flags.filter(Boolean).length

  console.log(
    `[prerender] wrote /home, /wiki, 404.html, detail.html and ${renderedPokemon}/${POPULAR_POKEMON.length} Pokémon pages (extensionless + .html copies)`,
  )
}

main().catch((error) => {
  console.error('[prerender] failed:', error)
  process.exitCode = 1
})
