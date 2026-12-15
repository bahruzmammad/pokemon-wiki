import axios from 'axios'

const API_BASE_URL = 'https://pokeapi.co/api/v2'

export const DEFAULT_LIMIT = 100
export const LIST_LIMITS = [100, 250, 500]

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { Accept: 'application/json' },
})

export function getArtworkUrl(name) {
  return `https://img.pokemondb.net/artwork/large/${name}.jpg`
}

export function getFallbackArtworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

export function isCanceled(error) {
  return axios.isCancel(error) || error?.code === 'ERR_CANCELED'
}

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

function extractId(url = '') {
  const match = url.match(/\/(\d+)\/?$/)
  return match ? Number(match[1]) : 0
}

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

export function getEnglishFlavorText(species) {
  const entry = species?.flavor_text_entries?.find(
    (item) => item.language?.name === 'en',
  )

  return entry ? entry.flavor_text.replace(/[\n\f\r]/g, ' ').replace(/\s+/g, ' ').trim() : ''
}

export function getGenus(species) {
  const entry = species?.genera?.find((item) => item.language?.name === 'en')
  return entry?.genus ?? ''
}

export default api
