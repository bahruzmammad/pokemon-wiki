import { Link } from 'react-router-dom'
import styled from 'styled-components'
import PokemonImage from './PokemonImage'
import { capitalize, formatId } from '../utils/format'

// Flat index card: number, framed artwork on a light tile, capitalized name.
const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  transition: border-color 0.15s ease, background 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`

const Number = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const Arrow = styled.span`
  font-size: 0.9rem;
  line-height: 1;
  color: ${({ theme }) => theme.colors.accent};
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity 0.15s ease, transform 0.15s ease;

  ${Card}:hover & {
    opacity: 1;
    transform: translateX(0);
  }
`

const Figure = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1 / 1;
  padding: 10px;
  border: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.artTile};
  overflow: hidden;
`

const Artwork = styled(PokemonImage)`
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: ${({ theme }) => theme.radii.sm};
  transition: transform 0.18s ease;

  ${Card}:hover & {
    transform: scale(1.03);
  }
`

const Name = styled.span`
  padding: 0 2px 2px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.9375rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

function PokemonCard({ pokemon }) {
  return (
    <Card
      to={`/pokemon/${pokemon.name}`}
      aria-label={`View ${capitalize(pokemon.name)}`}
    >
      <TopRow>
        <Number>{formatId(pokemon.id)}</Number>
        <Arrow aria-hidden="true">→</Arrow>
      </TopRow>
      <Figure>
        <Artwork
          src={pokemon.image}
          fallbackSrc={pokemon.fallbackImage}
          alt={capitalize(pokemon.name)}
        />
      </Figure>
      <Name>{capitalize(pokemon.name)}</Name>
    </Card>
  )
}

export default PokemonCard
