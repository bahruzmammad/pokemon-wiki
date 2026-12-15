import { Link, NavLink } from 'react-router-dom'
import styled from 'styled-components'
import { useThemeMode } from '../context/themeContext'
import { AUTHOR } from '../data/author'
import { THEME_MODES } from '../theme'
import Pokeball from './Pokeball'
import ThemeIcon from './ThemeIcon'

const THEME_LABELS = { system: 'System', dark: 'Dark', light: 'Light' }

// Fixed left documentation sidebar. On screens under 900px it collapses into
// a flat top bar while keeping navigation and the theme switcher reachable.
const Aside = styled.aside`
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: ${({ theme }) => theme.layout.sidebar};
  padding: 24px 16px 20px;
  background: ${({ theme }) => theme.colors.sidebarBg};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  overflow-y: auto;

  @media (max-width: 900px) {
    inset: 0 0 auto 0;
    width: 100%;
    height: 56px;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    padding: 0 16px;
    border-right: 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    overflow: visible;
  }
`

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 4px;
  border-radius: ${({ theme }) => theme.radii.md};

  &:hover strong {
    color: ${({ theme }) => theme.colors.accent};
  }

  @media (max-width: 900px) {
    padding: 0;
    gap: 8px;
  }
`

const Mark = styled.span`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bg};

  @media (max-width: 900px) {
    width: 30px;
    height: 30px;
    border-radius: ${({ theme }) => theme.radii.sm};
  }
`

const BrandText = styled.span`
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.2;

  strong {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.colors.text};
    transition: color 0.15s ease;
  }

  small {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.62rem;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  @media (max-width: 640px) {
    display: none;
  }
`

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 100%;

  @media (max-width: 900px) {
    flex-direction: row;
    align-items: center;
    width: auto;
    margin-left: auto;
    gap: 2px;
  }
`

const SectionLabel = styled.span`
  padding: 0 10px;
  margin-bottom: 4px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.64rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};

  @media (max-width: 900px) {
    display: none;
  }
`

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 10px;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }

  &.active {
    background: ${({ theme }) => theme.colors.accentSoft};
    border-color: ${({ theme }) => theme.colors.accentBorder};
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }

  @media (max-width: 900px) {
    padding: 5px 8px;
    gap: 6px;
    font-size: 0.8125rem;
  }
`

const ThemeBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;

  @media (max-width: 900px) {
    width: auto;
    flex-direction: row;
    align-items: center;
  }
`

const ThemeLabel = styled.span`
  padding: 0 10px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.64rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};

  @media (max-width: 900px) {
    display: none;
  }
`

const Switcher = styled.div`
  display: flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bg};
`

const ThemeButton = styled.button`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 7px;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.74rem;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }

  &[aria-pressed='true'] {
    background: ${({ theme }) => theme.colors.accentSoft};
    border-color: ${({ theme }) => theme.colors.accentBorder};
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }

  @media (max-width: 900px) {
    flex: none;
    padding: 5px 6px;

    .theme-label {
      display: none;
    }
  }
`

const SidebarFooter = styled.footer`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSoft};
  font-size: 0.72rem;
  line-height: 1.55;

  @media (max-width: 900px) {
    display: none;
  }
`

const AuthorLinks = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
`

const AuthorLink = styled.a`
  color: ${({ theme }) => theme.colors.link};
  font-size: 0.72rem;

  &:hover {
    text-decoration: underline;
  }
`

const Copyright = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.66rem;
  color: ${({ theme }) => theme.colors.textTertiary};
`

function HomeIcon() {
  return (
    <svg
      width="16"
      height="16"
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
  )
}

function WikiIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M8.5 7h7M8.5 11h5" />
    </svg>
  )
}

function Sidebar() {
  const { preference, setPreference } = useThemeMode()

  return (
    <Aside aria-label="Sidebar">
      <Brand to="/home" aria-label="Pokédex home">
        <Mark>
          <Pokeball size={26} />
        </Mark>
        <BrandText>
          <strong>Pokédex</strong>
          <small>Pokémon Wiki</small>
        </BrandText>
      </Brand>

      <Nav aria-label="Main navigation">
        <SectionLabel>Documentation</SectionLabel>
        <NavItem to="/home" end title="Home">
          <HomeIcon />
          Home
        </NavItem>
        <NavItem to="/wiki" title="Wiki">
          <WikiIcon />
          Wiki
        </NavItem>
      </Nav>

      <ThemeBlock>
        <ThemeLabel>Theme</ThemeLabel>
        <Switcher role="group" aria-label="Color theme">
          {THEME_MODES.map((mode) => {
            const label = THEME_LABELS[mode]
            const active = preference === mode

            return (
              <ThemeButton
                key={mode}
                type="button"
                aria-pressed={active}
                aria-label={`${label} theme`}
                title={`${label} theme`}
                onClick={() => setPreference(mode)}
              >
                <ThemeIcon mode={mode} />
                <span className="theme-label">{label}</span>
              </ThemeButton>
            )
          })}
        </Switcher>
      </ThemeBlock>

      <SidebarFooter>
        <AuthorLinks aria-label="Author links">
          {AUTHOR.links.map((link) => {
            const external = link.href.startsWith('http')
            return (
              <li key={link.label}>
                <AuthorLink
                  href={link.href}
                  title={link.display ?? link.label}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {link.label}
                  {external ? ' ↗' : ''}
                </AuthorLink>
              </li>
            )
          })}
        </AuthorLinks>
        <Copyright>{AUTHOR.copyright}</Copyright>
      </SidebarFooter>
    </Aside>
  )
}

export default Sidebar
