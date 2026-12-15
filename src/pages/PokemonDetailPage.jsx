import { useEffect, useState } from 'react'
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
import Pokeball from '../components/Pokeball'
import PokemonImage from '../components/PokemonImage'
import StatBar from '../components/StatBar'
import TypeBadge from '../components/TypeBadge'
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
  gap: 14px;
  margin-bottom: 22px;
`

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: rgba(22, 30, 48, 0.65);
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
  transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    border-color: ${({ theme }) => theme.colors.accentStrong};
    transform: translateX(-3px);
  }
`

const Crumb = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textDim};
`

const Hero = styled.section`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: center;
  gap: clamp(20px, 4vw, 48px);
  margin-bottom: 22px;
  padding: clamp(24px, 4vw, 44px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 28px;
  background:
    radial-gradient(circle at 18% 12%, rgba(255, 203, 5, 0.1), transparent 42%),
    linear-gradient(150deg, rgba(28, 37, 64, 0.78), rgba(16, 22, 37, 0.94));
  box-shadow: ${({ theme }) => theme.shadows.card};
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.red},
      ${({ theme }) => theme.colors.accent},
      transparent 82%
    );
    opacity: 0.85;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`

const ArtWrap = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  min-height: clamp(230px, 28vw, 340px);
`

const Watermark = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-12deg);
  opacity: 0.08;
  pointer-events: none;
`

const HeroArt = styled(PokemonImage)`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 360px;
  height: clamp(230px, 28vw, 340px);
  object-fit: contain;
  filter: drop-shadow(0 26px 30px rgba(0, 0, 0, 0.5));
`

const HeroMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
`

const Number = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.colors.accent};
`

const Genus = styled.span`
  padding-left: 12px;
  border-left: 1px solid ${({ theme }) => theme.colors.borderStrong};
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textDim};
`

const HeroName = styled.h1`
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  font-weight: 700;
  line-height: 1.02;
  color: ${({ theme }) => theme.colors.text};
`

const Types = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
`

const Flavor = styled.p`
  max-width: 560px;
  margin-top: 18px;
  font-size: 0.92rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 24px 0 0;
`

const Fact = styled.div`
  padding: 12px 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  background: rgba(148, 163, 184, 0.05);

  dt {
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textDim};
  }

  dd {
    margin: 4px 0 0;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.02rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
  }
`

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: start;
  gap: 20px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

const TotalRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};

  strong {
    font-family: ${({ theme }) => theme.fonts.mono};
    color: ${({ theme }) => theme.colors.accent};
  }
`

const AbilityList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const AbilityRow = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  background: rgba(148, 163, 184, 0.05);
`

const AbilityLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 12px;
`

const AbilityIndex = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.66rem;
  color: ${({ theme }) => theme.colors.textDim};
`

const AbilityName = styled.span`
  font-size: 0.88rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

const HiddenTag = styled.span`
  padding: 3px 10px;
  border: 1px solid ${({ theme }) => theme.colors.accentStrong};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.accentSoft};
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`

const SpeciesGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 22px;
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
  border-bottom: 1px dashed rgba(148, 163, 184, 0.14);

  dt {
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors.textMuted};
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
  padding: 3px 10px;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 1px solid
    ${({ $positive }) =>
      $positive ? 'rgba(52, 211, 153, 0.32)' : 'rgba(148, 163, 184, 0.16)'};
  background: ${({ $positive, theme }) =>
    $positive ? theme.colors.successSoft : 'rgba(148, 163, 184, 0.08)'};
  font-size: 0.68rem;
  font-weight: 700;
  color: ${({ $positive, theme }) =>
    $positive ? theme.colors.success : theme.colors.textDim};
`

const MoveList = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
  gap: 8px;
  max-height: 430px;
  padding-right: 8px;
  overflow-y: auto;
`

const MoveChip = styled.li`
  padding: 8px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: rgba(148, 163, 184, 0.05);
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.accentStrong};
    background: ${({ theme }) => theme.colors.accentSoft};
  }
`

const LoadingPanel = styled(Panel)`
  min-height: 380px;
`

function PokemonDetailPage() {
  const { name } = useParams()
  const [result, setResult] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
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

  const current = result?.name === name ? result : null
  const status = current ? (current.error ? 'error' : 'success') : 'loading'

  if (status === 'loading') {
    return (
      <>
        <TopBar>
          <BackLink to="/home">← Back to Pokédex</BackLink>
          <Crumb>National Dex</Crumb>
        </TopBar>
        <LoadingPanel>
          <Loader label={`Loading ${formatName(name)}…`} />
        </LoadingPanel>
      </>
    )
  }

  if (status === 'error') {
    return (
      <>
        <TopBar>
          <BackLink to="/home">← Back to Pokédex</BackLink>
          <Crumb>National Dex</Crumb>
        </TopBar>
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
      <TopBar>
        <BackLink to="/home">← Back to Pokédex</BackLink>
        <Crumb>National Dex / {formatId(pokemon.id)}</Crumb>
      </TopBar>

      <Hero>
        <ArtWrap>
          <Watermark aria-hidden="true">
            <Pokeball size={330} />
          </Watermark>
          <HeroArt
            key={pokemon.id}
            src={getArtworkUrl(pokemon.name)}
            fallbackSrc={getFallbackArtworkUrl(pokemon.id)}
            alt={capitalize(pokemon.name)}
            loading="eager"
          />
        </ArtWrap>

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
