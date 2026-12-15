import { useEffect, useState } from 'react'
import styled from 'styled-components'
import {
  DEFAULT_LIMIT,
  LIST_LIMITS,
  fetchPokemonList,
  getApiErrorMessage,
  isCanceled,
} from '../api/pokeApi'
import PokemonCard from '../components/PokemonCard'
import ErrorState from '../components/ErrorState'

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 34px;
`

const HeadingBlock = styled.div`
  max-width: 620px;
`

const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};

  &::before {
    content: '';
    width: 22px;
    height: 1px;
    background: ${({ theme }) => theme.colors.accent};
  }
`

const Title = styled.h1`
  font-size: clamp(2.2rem, 4.4vw, 3.2rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};

  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`

const Subtitle = styled.p`
  margin-top: 12px;
  max-width: 520px;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
`

const Count = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.colors.textDim};

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
  }
`

const Controls = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px 8px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: rgba(22, 30, 48, 0.7);
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Select = styled.select`
  appearance: none;
  padding: 6px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.surfaceRaised};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentStrong};
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(176px, 1fr));
  gap: 18px;
`

const SkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(176px, 1fr));
  gap: 18px;
`

const SkeletonCard = styled.div`
  height: 262px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: linear-gradient(
    100deg,
    rgba(28, 37, 64, 0.55) 25%,
    rgba(51, 65, 95, 0.5) 45%,
    rgba(28, 37, 64, 0.55) 65%
  );
  background-size: 220% 100%;
  animation: skeleton-shimmer 1.5s ease-in-out infinite;

  @keyframes skeleton-shimmer {
    from {
      background-position: 120% 0;
    }
    to {
      background-position: -120% 0;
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
  color: ${({ theme }) => theme.colors.textMuted};
`

function HomePage() {
  const [limit, setLimit] = useState(DEFAULT_LIMIT)
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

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

  const handleLimitChange = (event) => {
    setStatus('loading')
    setError('')
    setLimit(Number(event.target.value))
  }

  const handleRetry = () => {
    setStatus('loading')
    setError('')
    setReloadKey((key) => key + 1)
  }

  return (
    <>
      <Header>
        <HeadingBlock>
          <Eyebrow>National Dex</Eyebrow>
          <Title>
            Pokémon <span>Wiki</span>
          </Title>
          <Subtitle>
            Browse the National Pokédex, then open any species for its stats,
            abilities, moves and breeding data.
          </Subtitle>
        </HeadingBlock>

        <Meta>
          <Count>
            {status === 'success' ? (
              <>
                <strong>{items.length}</strong> of {total.toLocaleString()} species
              </>
            ) : (
              'Loading species…'
            )}
          </Count>
          <Controls htmlFor="limit">
            Show
            <Select
              id="limit"
              value={limit}
              onChange={handleLimitChange}
            >
              {LIST_LIMITS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </Select>
          </Controls>
        </Meta>
      </Header>

      {status === 'loading' && (
        <>
          <VisuallyHidden role="status">Loading Pokémon list…</VisuallyHidden>
          <SkeletonGrid aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <SkeletonCard key={index} />
            ))}
          </SkeletonGrid>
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
