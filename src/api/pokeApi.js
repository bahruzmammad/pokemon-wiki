import axios from 'axios'

// Single Axios instance for every PokéAPI request. Endpoints are documented
// on the /wiki page so the data layer and docs stay in sync.
const API_BASE_URL = 'https://pokeapi.co/api/v2'

export const DEFAULT_LIMIT = 100
export const LIST_LIMITS = [100, 250, 500]

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { Accept: 'application/json' },
})

// Primary artwork host (large JPG) and official sprite fallback keyed by id.
export function getArtworkUrl(name) {
  return `https://img.pokemondb.net/artwork/large/${name}.jpg`
}

export function getFallbackArtworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

// Axios reports aborted requests as CanceledError (or ERR_CANCELED in v1+).
export function isCanceled(error) {
  return axios.isCancel(error) || error?.code === 'ERR_CANCELED'
}

// Map HTTP/network failures onto short, user-facing guidance.
export function getApiErrorMessage(error) {
  if (error?.response?.status === 404) {
    return 'We could not find that Pokémon. It may not exist in the Pokédex.'
  }

  if (error?.response?.status) {
    return `PokéAPI responded with status ${error.response.status}. Please try again in a moment.`
  }

  if (error?.request) {
    return 'Network error — check your connection and try again.'
  }

  return 'Something went wrong while loading data. Please try again.'
}

// Resource URLs end with the National Dex number: .../pokemon/25/.
function extractId(url = '') {
  const match = url.match(/\/(\d+)\/?$/)
  return match ? Number(match[1]) : 0
}

/**
 * Fetch the index list and normalize each result to the card model:
 * { id, name, image, fallbackImage }. `limit` is configurable (100 by
 * default; 250 or 500 from the home toolbar).
 */
export async function fetchPokemonList(limit = DEFAULT_LIMIT, signal) {
  const { data } = await api.get('/pokemon', {
    params: { limit, offset: 0 },
    signal,
  })

  const items = data.results.map(({ name, url }) => {
    const id = extractId(url)
    return {
      id,
      name,
      image: getArtworkUrl(name),
      fallbackImage: getFallbackArtworkUrl(id),
    }
  })

  return { items, total: data.count }
}

/**
 * Fetch Pokémon and species data in parallel. Both requests share one
 * AbortSignal, so a single controller.abort() in useEffect cleanup cancels
 * both network calls when the route changes or the component unmounts.
 */
export async function fetchPokemonDetails(name, signal) {
  const [pokemonResponse, speciesResponse] = await Promise.all([
    api.get(`/pokemon/${name}`, { signal }),
    api.get(`/pokemon-species/${name}`, { signal }),
  ])

  return {
    pokemon: pokemonResponse.data,
    species: speciesResponse.data,
  }
}

// Flavor text contains control characters for line/page breaks; flatten them.
export function getEnglishFlavorText(species) {
  const entry = species?.flavor_text_entries?.find(
    (item) => item.language?.name === 'en',
  )

  return entry
    ? entry.flavor_text.replace(/[\n\f\r]/g, ' ').replace(/\s+/g, ' ').trim()
    : ''
}

export function getGenus(species) {
  const entry = species?.genera?.find((item) => item.language?.name === 'en')
  return entry?.genus ?? ''
}

export default api
