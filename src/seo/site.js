// Shared SEO configuration and metadata builders. Imported by the runtime hook
// (browser) and by the build-time prerender scripts (Node), so this module must
// stay free of browser-only APIs.

import { AUTHOR } from '../data/author.js'

export const SITE_URL = 'https://pokemon-wiki-rho.vercel.app'
export const SITE_NAME = 'Pokémon Wiki'
export const SITE_SHORT_NAME = 'PokéWiki'
export const DEFAULT_TITLE = 'Pokémon Wiki — Pokédex, Stats, Abilities & Moves'
export const DEFAULT_DESCRIPTION =
  'ArchWiki-style Pokémon Pokédex and wiki: browse 1,300+ species with base stats, abilities, moves, types, species data and artwork from PokéAPI. Flat light and dark themes.'

export const HOME_DESCRIPTION =
  'Browse the National Pokédex on Pokémon Wiki: explore 1,300+ species and open any entry for base stats, abilities, moves, types and species data.'

export const WIKI_TITLE = 'Wiki & API Documentation'
export const WIKI_DESCRIPTION =
  'Technical documentation for Pokémon Wiki: routes, PokéAPI endpoints, artwork fallback resolution, detail view sections, system/light/dark theme behavior and local development.'

export const DETAIL_DESCRIPTION_FALLBACK =
  'Base stats, abilities, moves, types and species data from the National Pokédex, powered by PokéAPI.'

export const OG_IMAGE = `${SITE_URL}/og-image.png`
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_IMAGE_ALT =
  'Pokémon Wiki — ArchWiki-style Pokédex built with React and PokéAPI'

export const ROBOTS_INDEX =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
export const ROBOTS_NOINDEX = 'noindex, follow'

// Popular species rendered as static internal links on /home and pre-rendered
// to full HTML at build time so search crawlers get complete entry content.
// Keep every slug identical to its PokéAPI resource name.
export const POPULAR_POKEMON = [
  'bulbasaur',
  'venusaur',
  'charmander',
  'charizard',
  'squirtle',
  'blastoise',
  'pikachu',
  'raichu',
  'eevee',
  'vaporeon',
  'jolteon',
  'flareon',
  'espeon',
  'umbreon',
  'leafeon',
  'glaceon',
  'sylveon',
  'gengar',
  'dragonite',
  'snorlax',
  'lapras',
  'mewtwo',
  'mew',
  'gyarados',
  'arcanine',
  'alakazam',
  'machamp',
  'ditto',
  'psyduck',
  'jigglypuff',
  'garchomp',
  'lucario',
  'gardevoir',
  'absol',
  'greninja',
  'rayquaza',
  'metagross',
  'salamence',
  'tyranitar',
  'meganium',
  'typhlosion',
  'feraligatr',
  'sceptile',
  'blaziken',
  'swampert',
  'torterra',
  'infernape',
  'empoleon',
  'serperior',
  'emboar',
  'samurott',
  'chesnaught',
  'delphox',
  'decidueye',
  'incineroar',
  'primarina',
  'rillaboom',
  'cinderace',
  'inteleon',
  'meowscarada',
  'skeledirge',
  'quaquaval',
]

// A short subset shown as quick links under the /home page header.
export const FEATURED_POKEMON = [
  'bulbasaur',
  'charizard',
  'pikachu',
  'eevee',
  'gengar',
  'mewtwo',
  'lucario',
  'greninja',
]

export const AUTHOR_EMAIL = AUTHOR.links
  .find((link) => link.label === 'Email')
  ?.href.replace(/^mailto:/, '')

export const AUTHOR_SAME_AS = AUTHOR.links
  .filter((link) => link.href.startsWith('http'))
  .map((link) => link.href)

// Build an absolute URL from a router path (used for canonical and OG tags).
export function absoluteUrl(path = '/') {
  if (/^https?:\/\//i.test(path)) return path
  if (!path || path === '/') return `${SITE_URL}/`

  const clean = String(path).split(/[?#]/)[0].replace(/^\/+/, '').replace(/\/+$/, '')
  return `${SITE_URL}/${clean}`
}

// Resolve title, description, canonical, robots and social metadata for a route.
export function buildPageMeta({
  title,
  description,
  path = '/home',
  noindex = false,
  socialType = 'website',
} = {}) {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE
  const url = absoluteUrl(path)
  const resolvedDescription = description || DEFAULT_DESCRIPTION

  return {
    title: fullTitle,
    description: resolvedDescription,
    url,
    canonical: noindex ? '' : url,
    robots: noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX,
    socialType,
    image: OG_IMAGE,
    imageWidth: OG_IMAGE_WIDTH,
    imageHeight: OG_IMAGE_HEIGHT,
    imageAlt: OG_IMAGE_ALT,
  }
}

// Schema.org JSON-LD graph: the site, its author and the current page.
export function buildStructuredData({
  title,
  description,
  path = '/home',
  pageType = 'WebPage',
  aboutName,
  omitPage = false,
} = {}) {
  const url = absoluteUrl(path)
  const pageTitle = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE
  const pageDescription = description || DEFAULT_DESCRIPTION

  const page = {
    '@type': pageType,
    '@id': `${url}#webpage`,
    url,
    name: pageTitle,
    headline: pageTitle,
    description: pageDescription,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    author: { '@id': `${SITE_URL}/#author` },
    publisher: { '@id': `${SITE_URL}/#author` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      caption: OG_IMAGE_ALT,
    },
  }

  if (aboutName) {
    page.about = { '@type': 'Thing', name: aboutName }
  }

  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ['Pokémon Pokédex', 'PokeWiki', 'Pokemon Wiki'],
      description: DEFAULT_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#author` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#author`,
      name: AUTHOR.name,
      alternateName: AUTHOR.handle,
      url: AUTHOR.website,
      email: AUTHOR_EMAIL,
      sameAs: AUTHOR_SAME_AS,
    },
  ]

  if (!omitPage) graph.push(page)

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

// Metadata for a Pokémon detail route (shared by the hook and prerenderer).
export function buildPokemonMeta({ slug, displayName, genus } = {}) {
  const name = displayName || slug || 'Pokémon'
  const title = `${name} — Stats, Abilities & Moves`
  const description = genus
    ? `${name} (${genus}): base stats, abilities, moves and species data from the National Pokédex on Pokémon Wiki.`
    : `${name}: base stats, abilities, moves, types and species data from the National Pokédex on Pokémon Wiki.`

  return {
    title,
    description,
    path: `/pokemon/${slug || ''}`,
    pageType: 'ItemPage',
    aboutName: name,
  }
}
