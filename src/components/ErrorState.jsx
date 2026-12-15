import { Link } from 'react-router-dom'
import styled from 'styled-components'

// Reusable inline error panel with optional retry and "back home" actions.
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 52px 24px;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
`

const Mark = styled.span`
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid ${({ theme }) => theme.colors.dangerBorder};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.dangerSoft};
  color: ${({ theme }) => theme.colors.danger};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.2rem;
  font-weight: 700;
`

const Title = styled.h2`
  margin-top: 4px;
  font-size: 1.25rem;
  font-weight: 600;
`

const Message = styled.p`
  max-width: 440px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.92rem;
  line-height: 1.65;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 8px;
`

const Button = styled.button`
  padding: 9px 18px;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 0.85rem;
  font-weight: 600;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`

const HomeLink = styled(Link)`
  padding: 9px 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.bg};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.85rem;
  font-weight: 600;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    background: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.accent};
  }
`

function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this data. Please try again.',
  onRetry,
  homeLink = true,
}) {
  return (
    <Wrapper role="alert">
      <Mark aria-hidden="true">!</Mark>
      <Title>{title}</Title>
      <Message>{message}</Message>
      <Actions>
        {onRetry && (
          <Button type="button" onClick={onRetry}>
            Try again
          </Button>
        )}
        {homeLink && <HomeLink to="/home">Back to Pokédex</HomeLink>}
      </Actions>
    </Wrapper>
  )
}

export default ErrorState
