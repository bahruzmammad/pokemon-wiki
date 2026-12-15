import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 64px 24px;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: linear-gradient(160deg, rgba(28, 37, 64, 0.6), rgba(16, 22, 37, 0.85));
`

const Mark = styled.span`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 1px solid rgba(255, 93, 108, 0.4);
  background: ${({ theme }) => theme.colors.dangerSoft};
  color: ${({ theme }) => theme.colors.danger};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.5rem;
  font-weight: 700;
`

const Title = styled.h2`
  font-size: 1.35rem;
  color: ${({ theme }) => theme.colors.text};
`

const Message = styled.p`
  max-width: 420px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.92rem;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 8px;
`

const Button = styled.button`
  padding: 11px 20px;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 1px solid transparent;
  background: ${({ theme }) => theme.colors.accent};
  color: #1a1400;
  font-size: 0.85rem;
  font-weight: 700;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 26px -12px rgba(255, 203, 5, 0.65);
  }
`

const HomeLink = styled(Link)`
  padding: 11px 20px;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: rgba(148, 163, 184, 0.06);
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.85rem;
  font-weight: 600;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentStrong};
    background: ${({ theme }) => theme.colors.accentSoft};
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
