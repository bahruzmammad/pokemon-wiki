import { Link, NavLink } from 'react-router-dom'
import styled from 'styled-components'
import Pokeball from './Pokeball'

const Aside = styled.aside`
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 34px;
  width: ${({ theme }) => theme.layout.sidebar};
  padding: 28px 18px;
  background: linear-gradient(
    180deg,
    rgba(20, 27, 45, 0.97),
    rgba(9, 13, 22, 0.99)
  );
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  backdrop-filter: blur(18px);

  @media (max-width: 900px) {
    width: ${({ theme }) => theme.layout.sidebarCompact};
    align-items: center;
    padding: 22px 12px;
    gap: 28px;
  }
`

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 4px;
  border-radius: ${({ theme }) => theme.radii.md};
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.9;
  }

  @media (max-width: 900px) {
    padding: 0;
  }
`

const Mark = styled.span`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 18px;
  border: 1px solid rgba(255, 203, 5, 0.24);
  background: radial-gradient(
    circle at 30% 20%,
    rgba(255, 203, 5, 0.16),
    rgba(16, 22, 37, 0.9)
  );
  box-shadow: 0 14px 30px -18px rgba(255, 203, 5, 0.5);

  @media (max-width: 900px) {
    width: 50px;
    height: 50px;
    border-radius: 16px;
  }
`

const BrandText = styled.span`
  display: flex;
  flex-direction: column;
  line-height: 1.2;

  strong {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.text};
  }

  small {
    font-size: 0.66rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textDim};
  }

  @media (max-width: 900px) {
    display: none;
  }
`

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
`

const NavLabel = styled.span`
  padding: 0 14px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textDim};

  @media (max-width: 900px) {
    display: none;
  }
`

const HomeLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  font-weight: 600;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    background: rgba(148, 163, 184, 0.08);
    color: ${({ theme }) => theme.colors.text};
  }

  &.active {
    background: ${({ theme }) => theme.colors.accentSoft};
    border-color: rgba(255, 203, 5, 0.28);
    color: ${({ theme }) => theme.colors.accent};
  }

  @media (max-width: 900px) {
    justify-content: center;
    padding: 13px;

    .nav-label {
      display: none;
    }
  }
`

const Footer = styled.footer`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: auto;
  padding: 16px 14px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 0.68rem;
  color: ${({ theme }) => theme.colors.textDim};

  a {
    color: ${({ theme }) => theme.colors.textMuted};
    transition: color 0.2s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.accent};
  }

  @media (max-width: 900px) {
    display: none;
  }
`

function Sidebar() {
  return (
    <Aside>
      <Brand to="/home" aria-label="Pokédex home">
        <Mark>
          <Pokeball size={38} />
        </Mark>
        <BrandText>
          <strong>Pokédex</strong>
          <small>Pokémon Wiki</small>
        </BrandText>
      </Brand>

      <Nav aria-label="Main navigation">
        <NavLabel>Menu</NavLabel>
        <HomeLink to="/home" title="Home">
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5.5 9.5V21h13V9.5" />
            <path d="M9.5 21v-6h5v6" />
          </svg>
          <span className="nav-label">Home</span>
        </HomeLink>
      </Nav>

      <Footer>
        <span>Data by PokéAPI</span>
        <a href="https://pokeapi.co" target="_blank" rel="noreferrer">
          pokeapi.co ↗
        </a>
      </Footer>
    </Aside>
  )
}

export default Sidebar
