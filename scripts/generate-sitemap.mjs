// Generates public/sitemap.xml before the Vite build. The full Pokémon list
// comes from PokéAPI so every detail route is discoverable by search engines.
// If PokéAPI is briefly unreachable the existing sitemap is kept (or the core
// pages are written) so a network blip never breaks a deployment.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  POPULAR_POKEMON,
  SITE_URL as DEFAULT_SITE_URL,
} from '../src/seo/site.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const sitemapPath = path.join(publicDir, 'sitemap.xml')

const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=2000'

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildSitemap(pokemon = []) {
  const lastmod = new Date().toISOString().slice(0, 10)
  const featured = new Set(POPULAR_POKEMON)

  const entries = [
    { loc: `${SITE_URL}/home`, changefreq: 'daily', priority: '1.0' },
    { loc: `${SITE_URL}/wiki`, changefreq: 'weekly', priority: '0.8' },
    ...pokemon.map(({ name }) => ({
      loc: `${SITE_URL}/pokemon/${name}`,
      changefreq: 'weekly',
      priority: featured.has(name) ? '0.8' : '0.6',
    })),
  ]

  const urls = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

async function fetchPokemonNames() {
  const response = await fetch(API_URL, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(20000),
  })

  if (!response.ok) {
    throw new Error(`PokéAPI responded with HTTP ${response.status}`)
  }

  const data = await response.json()
  const results = Array.isArray(data.results) ? data.results : []

  return results
    .map((entry) => entry?.name)
    .filter((name) => typeof name === 'string' && /^[a-z0-9-]+$/.test(name))
    .map((name) => ({ name }))
}

async function hasUsableSitemap() {
  try {
    const existing = await readFile(sitemapPath, 'utf8')
    return existing.includes('<urlset')
  } catch {
    return false
  }
}

async function main() {
  await mkdir(publicDir, { recursive: true })

  try {
    const pokemon = await fetchPokemonNames()
    if (pokemon.length === 0) throw new Error('PokéAPI returned an empty list')

    await writeFile(sitemapPath, buildSitemap(pokemon), 'utf8')
    console.log(
      `[sitemap] wrote ${pokemon.length + 2} URLs to public/sitemap.xml`,
    )
  } catch (error) {
    const existing = await hasUsableSitemap()

    if (!existing) {
      await writeFile(sitemapPath, buildSitemap([]), 'utf8')
    }

    console.warn(
      `[sitemap] PokéAPI unavailable (${error.message}); ${
        existing
          ? 'kept existing public/sitemap.xml'
          : 'wrote core pages only'
      }`,
    )
  }
}

main()
