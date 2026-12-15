import { Link } from 'react-router-dom'
import styled from 'styled-components'
import Pokeball from '../components/Pokeball'
import { usePageMeta } from '../seo/usePageMeta'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  min-height: 60vh;
  padding: 64px 20px;
  text-align: center;
`

const Code = styled.span`
  margin-top: 10px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(4rem, 13vw, 7rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

const Message = styled.p`
  max-width: 400px;
  font-size: 0.92rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.textSecondary};
`

const HomeLink = styled(Link)`
  margin-top: 10px;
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

function NotFoundPage() {
  usePageMeta({
    title: 'Page not found',
    description:
      'The requested page does not exist on Pokémon Wiki. Return to the Pokédex index or read the documentation.',
    path: '/404',
    noindex: true,
  })

  return (
    <Wrapper>
      <Pokeball size={64} />
      <Code>404</Code>
      <Title>Page not found</Title>
      <Message>
        This page does not exist in the wiki. Return to the Pokédex index or
        read the documentation for available routes.
      </Message>
      <HomeLink to="/home">Back to Pokédex</HomeLink>
    </Wrapper>
  )
}

export default NotFoundPage
