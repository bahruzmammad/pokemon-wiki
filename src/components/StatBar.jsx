import styled from 'styled-components'
import { formatStatName } from '../utils/format'

const Row = styled.div`
  display: grid;
  grid-template-columns: 78px minmax(0, 1fr) 42px;
  align-items: center;
  gap: 12px;

  & + & {
    margin-top: 14px;
  }
`

const Label = styled.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
`

const Track = styled.div`
  height: 9px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: rgba(148, 163, 184, 0.12);
  overflow: hidden;
`

const Fill = styled.div`
  width: ${({ $value }) => `${Math.min(($value / 180) * 100, 100)}%`};
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, ${({ $color }) => $color}, ${({ $color }) => $color}aa);
  box-shadow: 0 0 14px ${({ $color }) => $color}66;
  transition: width 0.7s cubic-bezier(0.22, 1, 0.36, 1);
`

const Value = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.82rem;
  font-weight: 600;
  text-align: right;
  color: ${({ theme }) => theme.colors.text};
`

function statColor(value) {
  if (value >= 120) return '#34d399'
  if (value >= 90) return '#a3e635'
  if (value >= 60) return '#ffcb05'
  return '#fb7185'
}

function StatBar({ name, value }) {
  return (
    <Row>
      <Label>{formatStatName(name)}</Label>
      <Track>
        <Fill $value={value} $color={statColor(value)} />
      </Track>
      <Value>{value}</Value>
    </Row>
  )
}

export default StatBar
