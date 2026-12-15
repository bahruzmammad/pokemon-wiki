import styled from 'styled-components'
import { AUTHOR } from '../data/author'

// Site-wide footer rendered under every route: author credit, copyright and links.
const FooterEl = styled.footer`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px 28px;
  margin-top: 64px;
  padding-top: 18px;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSoft};
  font-size: 0.78rem;
  line-height: 1.6;
`

const Identity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const AuthorLine = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};

  a {
    color: ${({ theme }) => theme.colors.link};
  }

  a:hover {
    text-decoration: underline;
  }

  span {
    color: ${({ theme }) => theme.colors.textTertiary};
  }
`

const Copyright = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
`

const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.link};
  font-size: 0.78rem;

  &:hover {
    text-decoration: underline;
  }
`

function Footer() {
  return (
    <FooterEl>
      <Identity>
        <AuthorLine>
          Built by{' '}
          <a href={AUTHOR.website} target="_blank" rel="noreferrer">
            {AUTHOR.name}
          </a>{' '}
          <span>({AUTHOR.handle})</span>
        </AuthorLine>
        <Copyright>{AUTHOR.copyright}</Copyright>
      </Identity>

      <Links aria-label="Author links">
        {AUTHOR.links.map((link) => {
          const external = link.href.startsWith('http')
          return (
            <li key={link.label}>
              <FooterLink
                href={link.href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {link.label}
                {external ? ' ↗' : ''}
              </FooterLink>
            </li>
          )
        })}
      </Links>
    </FooterEl>
  )
}

export default Footer
