import { Link } from 'react-router-dom'
import styled from 'styled-components'
import Pokeball from '../components/Pokeball'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  min-height: 60vh;
  padding: 72px 24px;
  text-align: center;
`

const Code = styled.span`
  margin-top: 12px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(4rem, 12vw, 7rem);
  font-weight: 700;
  line-height: 1;
  color: ${({ theme }) => theme.colors.accent};
  text-shadow: 0 0 42px rgba(255, 203, 5, 0.25);
`

const Title = styled.h1`
  font-size: 1.6rem;
  color: ${({ theme }) => theme.colors.text};
`

const Message = styled.p`
  max-width: 380px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.92rem;
`

const HomeLink = styled(Link)`
  margin-top: 10px;
  padding: 12px 22px;
  border-radius: ${({ theme }) => theme.radii.pill};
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

function NotFoundPage() {
  return (
    <Wrapper>
      <Pokeball size={72} />
      <Code>404</Code>
      <Title>This Pokémon fled the Pokédex</Title>
      <Message>
        The page you are looking for does not exist. Head back to the National
        Dex and keep exploring.
      </Message>
      <HomeLink to="/home">Back to Pokédex</HomeLink>
    </Wrapper>
  )
}

export default NotFoundPage
