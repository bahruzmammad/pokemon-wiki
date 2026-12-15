import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'
import {
  fetchPokemonDetails,
  getApiErrorMessage,
  getArtworkUrl,
  getEnglishFlavorText,
  getFallbackArtworkUrl,
  getGenus,
  isCanceled,
} from '../api/pokeApi'
import ErrorState from '../components/ErrorState'
import Loader from '../components/Loader'
import Panel from '../components/Panel'
import PokemonImage from '../components/PokemonImage'
import StatBar from '../components/StatBar'
import TypeBadge from '../components/TypeBadge'
import { buildPokemonMeta } from '../seo/site'
import { usePageMeta } from '../seo/usePageMeta'
import {
  capitalize,
  formatHeight,
  formatId,
  formatLabel,
  formatName,
  formatWeight,
} from '../utils/format'

const TopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};
`

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.link};

  &:hover {
    text-decoration: underline;
  }
`

const Crumb = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};
`

// Hero: artwork sits on a flat light tile in both themes so the white-backed
// JPG artwork never looks like a harsh cut-out on dark surfaces.
const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  align-items: center;
  gap: clamp(24px, 4vw, 48px);
  margin-bottom: 24px;
  padding-bottom: 28px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`

const ArtPanel = styled.div`
  display: grid;
  place-items: center;
  min-height: 300px;
  padding: clamp(18px, 3vw, 28px);
  border: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-radius: ${({ theme }) => theme.radii.xl};
  background: ${({ theme }) => theme.colors.artTile};
`

const HeroArt = styled(PokemonImage)`
  width: 100%;
  max-width: 300px;
  height: clamp(216px, 24vw, 300px);
  object-fit: contain;
  border-radius: ${({ theme }) => theme.radii.sm};
`

const HeroMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
`

const Number = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.colors.accent};
`

const Genus = styled.span`
  padding-left: 10px;
  border-left: 1px solid ${({ theme }) => theme.colors.borderSoft};
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const HeroName = styled.h1`
  font-size: clamp(2.1rem, 4.8vw, 3rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.text};
`

const Types = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
`

const Flavor = styled.p`
  max-width: 560px;
  margin-top: 16px;
  font-size: 1rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.colors.textSecondary};
`

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 24px 0 0;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};

  @media (max-width: 460px) {
    grid-template-columns: 1fr;
  }
`

const Fact = styled.div`
  padding: 12px 14px 12px 0;

  & + & {
    padding-left: 14px;
    border-left: 1px solid ${({ theme }) => theme.colors.borderSoft};
  }

  dt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.64rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  dd {
    margin: 5px 0 0;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
  }

  @media (max-width: 460px) {
    padding: 10px 0;

    & + & {
      padding-left: 0;
      border-left: 0;
      border-top: 1px solid ${({ theme }) => theme.colors.borderSoft};
    }
  }
`

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
  align-items: start;
  gap: 16px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`

const TotalRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSoft};
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};

  strong {
    font-family: ${({ theme }) => theme.fonts.mono};
    color: ${({ theme }) => theme.colors.text};
  }
`

const AbilityList = styled.ul`
  display: flex;
  flex-direction: column;
`

const AbilityRow = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};

  &:first-child {
    padding-top: 2px;
  }

  &:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }
`

const AbilityLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
`

const AbilityIndex = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const AbilityName = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`

const HiddenTag = styled.span`
  padding: 2px 8px;
  border: 1px solid ${({ theme }) => theme.colors.accentBorder};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`

const SpeciesGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 24px;
  margin: 0;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`

const SpeciesItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};

  dt {
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  dd {
    margin: 0;
    font-size: 0.8rem;
    font-weight: 600;
    text-align: right;
    color: ${({ theme }) => theme.colors.text};
  }
`

const Flag = styled.span`
  padding: 2px 9px;
  border: 1px solid
    ${({ $positive, theme }) =>
      $positive ? theme.colors.successBorder : theme.colors.borderSoft};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ $positive, theme }) =>
    $positive ? theme.colors.successSoft : theme.colors.bgSecondary};
  color: ${({ $positive, theme }) =>
    $positive ? theme.colors.success : theme.colors.textSecondary};
  font-size: 0.7rem;
  font-weight: 600;
`

const MoveList = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
  gap: 6px;
  max-height: 420px;
  padding-right: 4px;
  overflow-y: auto;
`

const MoveChip = styled.li`
  padding: 6px 10px;
  border: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.76rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: border-color 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.text};
  }
`

const LoadingPanel = styled(Panel)`
  display: grid;
  place-items: center;
  min-height: 340px;
`

// Shared breadcrumb row for the loading, error and loaded states.
function Breadcrumb({ id }) {
  return (
    <TopBar>
      <BackLink to="/home">← Back to Pokédex</BackLink>
      <Crumb>{id ? `National Dex / ${id}` : 'National Dex'}</Crumb>
    </TopBar>
  )
}

function PokemonDetailPage({ initialResult }) {
  const { name } = useParams()
  // Prerendered entries pass their payload through `initialResult`; keying the
  // state by route param still prevents stale content on client-side changes.
  const [result, setResult] = useState(() =>
    initialResult?.name === name ? initialResult : null,
  )
  const [reloadKey, setReloadKey] = useState(0)
  // Consume the prerendered payload on the first mount only, so later visits
  // to the same slug and explicit retries still fetch fresh data.
  const skipInitialFetch = useRef(
    Boolean(initialResult && initialResult.name === name),
  )

  // Fetch Pokémon + species in parallel. Aborting the controller cancels both
  // requests on unmount or route change, and `active` blocks stale updates.
  useEffect(() => {
    if (skipInitialFetch.current) {
      skipInitialFetch.current = false
      return undefined
    }

    const controller = new AbortController()
    let active = true

    fetchPokemonDetails(name, controller.signal)
      .then((data) => {
        if (!active) return
        setResult({ name, data, error: '' })
      })
      .catch((err) => {
        if (!active || isCanceled(err)) return
        setResult({ name, data: null, error: getApiErrorMessage(err) })
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [name, reloadKey])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [name])

  // Keying the result by route param prevents stale content flashing while the
  // next Pokémon loads, without setting state synchronously inside the effect.
  const current = result?.name === name ? result : null
  const status = current ? (current.error ? 'error' : 'success') : 'loading'

  // Route-level SEO: prefer the loaded species name so numeric URLs such as
  // /pokemon/25 canonicalize to /pokemon/pikachu. Unknown entries are noindex.
  const loadedPokemon = current?.data?.pokemon
  const loadedSpecies = current?.data?.species
  const displayName = formatName(loadedPokemon?.name ?? name ?? '')
  usePageMeta({
    ...buildPokemonMeta({
      slug: loadedPokemon?.name ?? name ?? '',
      displayName,
      genus: loadedSpecies ? getGenus(loadedSpecies) : '',
    }),
    noindex: status === 'error',
  })

  if (status === 'loading') {
    return (
      <>
        <Breadcrumb />
        <LoadingPanel>
          <Loader label={`Loading ${formatName(name)}…`} />
        </LoadingPanel>
      </>
    )
  }

  if (status === 'error') {
    return (
      <>
        <Breadcrumb />
        <ErrorState
          title="Pokémon not found"
          message={current.error}
          onRetry={() => {
            setResult(null)
            setReloadKey((key) => key + 1)
          }}
        />
      </>
    )
  }

  const { pokemon, species } = current.data
  const flavor = getEnglishFlavorText(species)
  const genus = getGenus(species)
  const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0)
  const moves = [...new Set(pokemon.moves.map((entry) => entry.move.name))].sort(
    (a, b) => a.localeCompare(b),
  )

  const speciesFacts = [
    { label: 'Base Happiness', value: species.base_happiness ?? '—' },
    { label: 'Capture Rate', value: species.capture_rate ?? '—' },
    { label: 'Color', value: formatLabel(species.color?.name) },
    { label: 'Growth Rate', value: formatLabel(species.growth_rate?.name) },
    { label: 'Habitat', value: formatLabel(species.habitat?.name, 'Unknown') },
    { label: 'Shape', value: formatLabel(species.shape?.name) },
  ]

  const speciesFlags = [
    { label: 'Baby', value: species.is_baby },
    { label: 'Legendary', value: species.is_legendary },
    { label: 'Mythical', value: species.is_mythical },
  ]

  return (
    <>
      <Breadcrumb id={formatId(pokemon.id)} />

      <Hero>
        <ArtPanel>
          <HeroArt
            key={pokemon.id}
            src={getArtworkUrl(pokemon.name)}
            fallbackSrc={getFallbackArtworkUrl(pokemon.id)}
            alt={capitalize(pokemon.name)}
            loading="eager"
            fetchPriority="high"
          />
        </ArtPanel>

        <div>
          <HeroMeta>
            <Number>{formatId(pokemon.id)}</Number>
            {genus && <Genus>{genus}</Genus>}
          </HeroMeta>
          <HeroName>{capitalize(pokemon.name)}</HeroName>
          <Types>
            {pokemon.types.map((entry) => (
              <TypeBadge key={entry.slot} type={entry.type.name} />
            ))}
          </Types>
          {flavor && <Flavor>{flavor}</Flavor>}
          <Facts>
            <Fact>
              <dt>Height</dt>
              <dd>{formatHeight(pokemon.height)}</dd>
            </Fact>
            <Fact>
              <dt>Weight</dt>
              <dd>{formatWeight(pokemon.weight)}</dd>
            </Fact>
            <Fact>
              <dt>Base XP</dt>
              <dd>{pokemon.base_experience ?? '—'}</dd>
            </Fact>
          </Facts>
        </div>
      </Hero>

      <DetailGrid>
        <Panel title="Base Stats" hint={`Total ${totalStats}`}>
          {pokemon.stats.map((stat) => (
            <StatBar
              key={stat.stat.name}
              name={stat.stat.name}
              value={stat.base_stat}
            />
          ))}
          <TotalRow>
            <span>Total</span>
            <strong>{totalStats}</strong>
          </TotalRow>
        </Panel>

        <Panel title="Abilities" hint={`${pokemon.abilities.length} total`}>
          <AbilityList>
            {pokemon.abilities.map((entry) => (
              <AbilityRow key={entry.ability.name}>
                <AbilityLeft>
                  <AbilityIndex>
                    {String(entry.slot).padStart(2, '0')}
                  </AbilityIndex>
                  <AbilityName>{formatName(entry.ability.name)}</AbilityName>
                </AbilityLeft>
                {entry.is_hidden && <HiddenTag>Hidden</HiddenTag>}
              </AbilityRow>
            ))}
          </AbilityList>
        </Panel>

        <Panel
          title="Species Info"
          hint={formatLabel(species.generation?.name, 'Dex')}
        >
          <SpeciesGrid>
            {speciesFacts.map((fact) => (
              <SpeciesItem key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </SpeciesItem>
            ))}
            {speciesFlags.map((flag) => (
              <SpeciesItem key={flag.label}>
                <dt>{flag.label}</dt>
                <dd>
                  <Flag $positive={flag.value}>{flag.value ? 'Yes' : 'No'}</Flag>
                </dd>
              </SpeciesItem>
            ))}
          </SpeciesGrid>
        </Panel>

        <Panel title="Moves" hint={`${moves.length} moves`}>
          <MoveList>
            {moves.map((move) => (
              <MoveChip key={move} title={formatName(move)}>
                {formatName(move)}
              </MoveChip>
            ))}
          </MoveList>
        </Panel>
      </DetailGrid>
    </>
  )
}

export default PokemonDetailPage
