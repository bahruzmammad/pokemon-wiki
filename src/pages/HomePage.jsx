import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import {
  DEFAULT_LIMIT,
  LIST_LIMITS,
  fetchPokemonList,
  getApiErrorMessage,
  isCanceled,
} from '../api/pokeApi'
import ErrorState from '../components/ErrorState'
import PokemonCard from '../components/PokemonCard'
import { FEATURED_POKEMON, HOME_DESCRIPTION } from '../seo/site'
import { usePageMeta } from '../seo/usePageMeta'
import { formatName } from '../utils/format'

// ArchWiki-style page header: small mono eyebrow, title and a 1px rule.
const PageHeader = styled.header`
  padding-bottom: 16px;
  margin-bottom: 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Eyebrow = styled.span`
  display: block;
  margin-bottom: 6px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`

const Title = styled.h1`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.text};
`

const Subtitle = styled.p`
  max-width: 640px;
  margin-top: 8px;
  font-size: 0.96rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.textSecondary};
`

// Static internal links: rendered in the prerendered HTML as well, giving
// crawlers and no-JS visitors a way into popular entries and the wiki.
const Popular = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  margin-top: 16px;
  font-size: 0.8rem;
`

const PopularLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const PopularLink = styled(Link)`
  color: ${({ theme }) => theme.colors.link};
  border-bottom: 1px solid transparent;

  &:hover {
    border-bottom-color: ${({ theme }) => theme.colors.link};
  }
`

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
`

const Count = styled.p`
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
  }
`

const LimitControl = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`

const Segmented = styled.div`
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bgSecondary};
`

const SegmentButton = styled.button`
  padding: 4px 11px;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }

  &[aria-pressed='true'] {
    background: ${({ theme }) => theme.colors.accentSoft};
    border-color: ${({ theme }) => theme.colors.accentBorder};
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(186px, 1fr));
  gap: 16px;
`

// Pulse-only skeleton: no gradient shimmer, matching the zero-gradient UI.
const SkeletonCard = styled.div`
  height: 256px;
  border: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.bgSecondary};
  animation: skeleton-pulse 1.4s ease-in-out infinite;

  @keyframes skeleton-pulse {
    50% {
      opacity: 0.5;
    }
  }
`

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`

const Empty = styled.p`
  padding: 48px 0;
  text-align: center;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`

function HomePage() {
  usePageMeta({
    description: HOME_DESCRIPTION,
    path: '/home',
    pageType: 'CollectionPage',
    aboutName: 'Pokémon National Pokédex',
  })

  const [limit, setLimit] = useState(DEFAULT_LIMIT)
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  // Load the index whenever the limit changes or the user retries. The cleanup
  // aborts the request and flips `active` so late responses are ignored.
  useEffect(() => {
    const controller = new AbortController()
    let active = true

    fetchPokemonList(limit, controller.signal)
      .then((data) => {
        if (!active) return
        setItems(data.items)
        setTotal(data.total)
        setError('')
        setStatus('success')
      })
      .catch((err) => {
        if (!active || isCanceled(err)) return
        setError(getApiErrorMessage(err))
        setStatus('error')
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [limit, reloadKey])

  // Loading flags are set in event handlers so the effect body stays free of
  // synchronous state updates (React 19 lint rule) and StrictMode-safe.
  const handleLimitChange = (value) => {
    if (value === limit) return
    setStatus('loading')
    setError('')
    setLimit(value)
  }

  const handleRetry = () => {
    setStatus('loading')
    setError('')
    setReloadKey((key) => key + 1)
  }

  return (
    <>
      <PageHeader>
        <Eyebrow>National Dex</Eyebrow>
        <Title>Pokémon</Title>
        <Subtitle>
          Browse 1,300+ species from every generation of the National Pokédex.
          Open any entry for base stats, abilities, moves, types and species
          metadata.
        </Subtitle>
        <Popular aria-label="Popular entries">
          <PopularLabel>Popular</PopularLabel>
          {FEATURED_POKEMON.map((slug) => (
            <PopularLink key={slug} to={`/pokemon/${slug}`}>
              {formatName(slug)}
            </PopularLink>
          ))}
          <PopularLink to="/wiki">Wiki &amp; API docs →</PopularLink>
        </Popular>
      </PageHeader>

      <Toolbar>
        <Count>
          {status === 'success' ? (
            <>
              <strong>{items.length}</strong> of {total.toLocaleString()} species
            </>
          ) : (
            'Loading species…'
          )}
        </Count>

        <LimitControl>
          <span id="limit-label">Show</span>
          <Segmented role="group" aria-labelledby="limit-label">
            {LIST_LIMITS.map((value) => (
              <SegmentButton
                key={value}
                type="button"
                aria-pressed={limit === value}
                onClick={() => handleLimitChange(value)}
              >
                {value}
              </SegmentButton>
            ))}
          </Segmented>
        </LimitControl>
      </Toolbar>

      {status === 'loading' && (
        <>
          <VisuallyHidden role="status">Loading Pokémon list…</VisuallyHidden>
          <Grid aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <SkeletonCard key={index} />
            ))}
          </Grid>
        </>
      )}

      {status === 'error' && (
        <ErrorState
          title="Couldn't load the Pokédex"
          message={error}
          onRetry={handleRetry}
          homeLink={false}
        />
      )}

      {status === 'success' &&
        (items.length > 0 ? (
          <Grid>
            {items.map((pokemon) => (
              <PokemonCard key={pokemon.name} pokemon={pokemon} />
            ))}
          </Grid>
        ) : (
          <Empty>No Pokémon were found.</Empty>
        ))}
    </>
  )
}

export default HomePage
