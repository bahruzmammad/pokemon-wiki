import styled from 'styled-components'
import { formatName } from '../utils/format'

// Official type colors used only for the small dot; label text stays neutral
// so contrast is readable in both light and dark palettes.
const TYPE_COLORS = {
  normal: '#a8a77a',
  fire: '#ee8130',
  water: '#6390f0',
  electric: '#d9a900',
  grass: '#6aab3c',
  ice: '#4fb7c4',
  fighting: '#c22e28',
  poison: '#a33ea1',
  ground: '#c9a227',
  flying: '#8d7ae6',
  psychic: '#e8467c',
  bug: '#8e9c16',
  rock: '#a8932c',
  ghost: '#735797',
  dragon: '#6f35fc',
  dark: '#705746',
  steel: '#8a8aa3',
  fairy: '#d685ad',
  stellar: '#40b5a5',
  unknown: '#68a090',
}

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px 3px 8px;
  border: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.bgSecondary};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.5;
  white-space: nowrap;
`

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`

function TypeBadge({ type }) {
  return (
    <Badge>
      <Dot $color={TYPE_COLORS[type] ?? TYPE_COLORS.unknown} aria-hidden="true" />
      {formatName(type)}
    </Badge>
  )
}

export default TypeBadge
