import { Link } from 'react-router-dom'
import styled from 'styled-components'
import PokemonImage from './PokemonImage'
import { capitalize, formatId } from '../utils/format'

const Card = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px 16px 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: linear-gradient(
    165deg,
    rgba(28, 37, 64, 0.66),
    rgba(16, 22, 37, 0.9)
  );
  box-shadow: ${({ theme }) => theme.shadows.card};
  overflow: hidden;
  transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;

  &::before {
    content: '';
    position: absolute;
    inset: -35% 25% auto;
    height: 65%;
    background: radial-gradient(
      circle,
      rgba(255, 203, 5, 0.16),
      transparent 70%
    );
    opacity: 0;
    transition: opacity 0.28s ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-6px);
    border-color: ${({ theme }) => theme.colors.accentStrong};
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }

  &:hover::before {
    opacity: 1;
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
  font-weight: 600;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.textDim};
`

const Arrow = styled.span`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textDim};
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.24s ease, transform 0.24s ease, color 0.24s ease;

  ${Card}:hover & {
    opacity: 1;
    transform: translateX(0);
    color: ${({ theme }) => theme.colors.accent};
  }
`

const Figure = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1 / 1;

  &::before {
    content: '';
    position: absolute;
    width: 76%;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    border: 1px dashed rgba(148, 163, 184, 0.18);
    background: radial-gradient(
      circle at 50% 40%,
      rgba(255, 203, 5, 0.1),
      transparent 68%
    );
    transition: transform 0.28s ease, border-color 0.28s ease;
  }

  ${Card}:hover &::before {
    transform: scale(1.06);
    border-color: rgba(255, 203, 5, 0.35);
  }
`

const Artwork = styled(PokemonImage)`
  position: relative;
  z-index: 1;
  width: 84%;
  height: 84%;
  object-fit: contain;
  filter: drop-shadow(0 18px 20px rgba(0, 0, 0, 0.45));
  transition: transform 0.28s ease;

  ${Card}:hover & {
    transform: translateY(-4px) scale(1.05);
  }
`

const Name = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

function PokemonCard({ pokemon }) {
  return (
    <Card to={`/pokemon/${pokemon.name}`} aria-label={`View ${capitalize(pokemon.name)}`}>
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
