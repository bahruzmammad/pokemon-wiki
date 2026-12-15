import styled from 'styled-components'
import { formatStatName } from '../utils/format'

// Bars are flat solid fills scaled against 180 so 255-point stats clamp at 100%.
const Row = styled.div`
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr) 40px;
  align-items: center;
  gap: 12px;

  & + & {
    margin-top: 12px;
  }
`

const Label = styled.span`
  font-size: 0.8rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: nowrap;
`

const Track = styled.div`
  height: 6px;
  border-radius: 3px;
  background: ${({ theme }) => theme.colors.borderSoft};
  overflow: hidden;
`

const Fill = styled.div`
  width: ${({ $value }) => `${Math.min(($value / 180) * 100, 100)}%`};
  height: 100%;
  border-radius: inherit;
  background: ${({ theme }) => theme.colors.accent};
  transition: width 0.45s ease;
`

const Value = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8rem;
  font-weight: 600;
  text-align: right;
  color: ${({ theme }) => theme.colors.text};
`

function StatBar({ name, value }) {
  return (
    <Row>
      <Label>{formatStatName(name)}</Label>
      <Track>
        <Fill $value={value} />
      </Track>
      <Value>{value}</Value>
    </Row>
  )
}

export default StatBar
