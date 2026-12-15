import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import Callout from '../components/Callout'
import CodeBlock from '../components/CodeBlock'
import { AUTHOR } from '../data/author'
import { WIKI_DESCRIPTION, WIKI_TITLE } from '../seo/site'
import { usePageMeta } from '../seo/usePageMeta'

const TOC_ITEMS = [
  { id: 'routes', label: 'Routes' },
  { id: 'api', label: 'PokéAPI endpoints' },
  { id: 'artwork', label: 'Artwork resolution' },
  { id: 'detail', label: 'Detail view sections' },
  { id: 'themes', label: 'Theme modes' },
  { id: 'author', label: 'Author & references' },
  { id: 'local', label: 'Local development' },
]

const META = [
  'PokéAPI v2',
  'React 19',
  'Vite 8',
  'styled-components 6',
  'Zero gradients',
]

// ---------- Header ----------

const PageHeader = styled.header`
  margin-bottom: 34px;
  padding-bottom: 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Eyebrow = styled.span`
  display: block;
  margin-bottom: 6px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`

const Title = styled.h1`
  font-size: clamp(2rem, 4vw, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.text};
`

const Lead = styled.p`
  max-width: 720px;
  margin-top: 10px;
  font-size: 1.02rem;
  line-height: 1.72;
  color: ${({ theme }) => theme.colors.textSecondary};
`

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 18px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const MetaDot = styled.span`
  margin: 0 8px;
`

// ---------- Layout & table of contents ----------

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 196px;
  align-items: start;
  gap: 48px;

  @media (max-width: 1320px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }
`

const Article = styled.article`
  min-width: 0;
  max-width: 840px;
`

const Toc = styled.nav`
  position: sticky;
  top: 32px;
  padding-left: 16px;
  border-left: 1px solid ${({ theme }) => theme.colors.borderSoft};

  @media (max-width: 1320px) {
    display: none;
  }
`

const TocTitle = styled.p`
  margin-bottom: 10px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const TocList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 7px;
`

const TocLink = styled.a`
  display: block;
  font-size: 0.8rem;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`

// ---------- Documentation typography ----------

const Section = styled.section`
  scroll-margin-top: 84px;

  & + & {
    margin-top: 46px;
  }
`

const SectionTitle = styled.h2`
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};
  font-size: clamp(1.4rem, 2.2vw, 1.65rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  color: ${({ theme }) => theme.colors.text};
`

const SectionNumber = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0;
  color: ${({ theme }) => theme.colors.accent};
`

const SectionIntro = styled.p`
  margin-top: 12px;
  font-size: 1rem;
  line-height: 1.72;
  color: ${({ theme }) => theme.colors.textSecondary};
`

const Prose = styled.div`
  margin-top: 14px;
  font-size: 0.94rem;
  line-height: 1.78;
  color: ${({ theme }) => theme.colors.text};

  p + p {
    margin-top: 12px;
  }

  strong {
    font-weight: 600;
  }

  a {
    color: ${({ theme }) => theme.colors.link};
  }

  a:hover {
    text-decoration: underline;
  }
`

const SubTitle = styled.h3`
  margin-top: 28px;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.012em;
  color: ${({ theme }) => theme.colors.text};
`

const Steps = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
  padding-left: 22px;
  list-style: decimal;
  font-size: 0.93rem;
  line-height: 1.72;
  color: ${({ theme }) => theme.colors.text};

  li::marker {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.85em;
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  strong {
    font-weight: 600;
  }
`

// ---------- Reference tables ----------

const TableWrap = styled.div`
  margin-top: 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surface};
  overflow-x: auto;
`

const Table = styled.table`
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  font-size: 0.85rem;
  line-height: 1.6;

  th {
    padding: 9px 14px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.bgSecondary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-align: left;
    text-transform: uppercase;
    white-space: nowrap;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  td {
    padding: 11px 14px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};
    vertical-align: top;
    color: ${({ theme }) => theme.colors.text};
  }

  tbody tr:last-child td {
    border-bottom: 0;
  }

  tbody tr:hover td {
    background: ${({ theme }) => theme.colors.surfaceHover};
  }

  td code {
    font-size: 0.8em;
  }

  td:first-child code {
    white-space: nowrap;
  }
`

const TableLink = styled.a`
  color: ${({ theme }) => theme.colors.link};
  overflow-wrap: anywhere;

  &:hover {
    text-decoration: underline;
  }
`

// ---------- Page ----------

function WikiPage() {
  usePageMeta({
    title: WIKI_TITLE,
    description: WIKI_DESCRIPTION,
    path: '/wiki',
    pageType: 'TechArticle',
    aboutName: 'PokéAPI and the Pokémon Wiki',
  })

  return (
    <>
      <PageHeader>
        <Eyebrow>Documentation</Eyebrow>
        <Title>Pokémon Wiki</Title>
        <Lead>
          A technical reference for this Pokédex: the routes it exposes, the
          PokéAPI resources it reads, how artwork is resolved, how the theme
          system works, and what each section of a Pokémon entry contains.
        </Lead>
        <MetaRow>
          {META.map((item, index) => (
            <Fragment key={item}>
              {index > 0 && (
                <MetaDot aria-hidden="true">·</MetaDot>
              )}
              <span>{item}</span>
            </Fragment>
          ))}
        </MetaRow>
      </PageHeader>

      <Layout>
        <Article>
          {/* 01 — Routes */}
          <Section id="routes">
            <SectionTitle>
              <SectionNumber>01</SectionNumber>
              Routes
            </SectionTitle>
            <SectionIntro>
              Client-side routing is handled by <code>BrowserRouter</code> in{' '}
              <code>src/App.jsx</code>. The root path redirects to the index,
              unknown paths render a not-found view, and every route shares the
              same sidebar and footer.
            </SectionIntro>

            <TableWrap>
              <Table>
                <thead>
                  <tr>
                    <th scope="col">Route</th>
                    <th scope="col">View</th>
                    <th scope="col">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>/</code>
                    </td>
                    <td>
                      <code>Navigate</code>
                    </td>
                    <td>
                      Redirects to <code>/home</code> with <code>replace</code>{' '}
                      so the back button skips the empty root.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>/home</code>
                    </td>
                    <td>
                      <code>HomePage</code>
                    </td>
                    <td>
                      Index grid of Pokémon with a configurable limit of 100,
                      250 or 500 entries.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>/pokemon/:name</code>
                    </td>
                    <td>
                      <code>PokemonDetailPage</code>
                    </td>
                    <td>
                      Stats, abilities, moves and species metadata for one
                      Pokémon.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>/wiki</code>
                    </td>
                    <td>
                      <code>WikiPage</code>
                    </td>
                    <td>This documentation and technical reference page.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>*</code>
                    </td>
                    <td>
                      <code>NotFoundPage</code>
                    </td>
                    <td>
                      Fallback view for unknown paths with a link back to the
                      Pokédex.
                    </td>
                  </tr>
                </tbody>
              </Table>
            </TableWrap>

            <Prose>
              <p>
                The <code>:name</code> parameter accepts a species name or a
                National Pokédex number, matching PokéAPI&apos;s own lookup
                rules, so <code>/pokemon/pikachu</code> and{' '}
                <code>/pokemon/25</code> both resolve. The back link on every
                detail page returns to <code>/home</code>.
              </p>
            </Prose>
          </Section>

          {/* 02 — PokéAPI endpoints */}
          <Section id="api">
            <SectionTitle>
              <SectionNumber>02</SectionNumber>
              PokéAPI endpoints
            </SectionTitle>
            <SectionIntro>
              Every request goes through one Axios instance in{' '}
              <code>src/api/pokeApi.js</code> with a base URL of{' '}
              <code>https://pokeapi.co/api/v2</code> and a 20 second timeout.
              The list view uses one endpoint; the detail view requests two
              resources in parallel.
            </SectionIntro>

            <TableWrap>
              <Table>
                <thead>
                  <tr>
                    <th scope="col">Method</th>
                    <th scope="col">Endpoint</th>
                    <th scope="col">Used by</th>
                    <th scope="col">Data returned</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>GET</code>
                    </td>
                    <td>
                      <code>/pokemon?limit=100&amp;offset=0</code>
                    </td>
                    <td>
                      <code>HomePage</code>
                    </td>
                    <td>
                      Species names and resource URLs, mapped into the index
                      card model. <code>LIST_LIMITS</code> exposes 100, 250 and
                      500; <code>DEFAULT_LIMIT</code> is 100.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>GET</code>
                    </td>
                    <td>
                      <code>/pokemon/:name</code>
                    </td>
                    <td>
                      <code>PokemonDetailPage</code>
                    </td>
                    <td>
                      Types, height, weight, base experience, base stats,
                      abilities and the move list.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>GET</code>
                    </td>
                    <td>
                      <code>/pokemon-species/:name</code>
                    </td>
                    <td>
                      <code>PokemonDetailPage</code>
                    </td>
                    <td>
                      Happiness, capture rate, color, growth rate, habitat,
                      shape, baby/legendary/mythical flags, genus and flavor
                      text.
                    </td>
                  </tr>
                </tbody>
              </Table>
            </TableWrap>

            <Prose>
              <p>
                The detail loader uses <code>Promise.all</code>, so both
                payloads are ready before the view renders and a failure on
                either request produces the same error panel.
              </p>
            </Prose>

            <CodeBlock label="src/api/pokeApi.js — parallel detail fetch">{`export async function fetchPokemonDetails(name, signal) {
  const [pokemonResponse, speciesResponse] = await Promise.all([
    api.get(\`/pokemon/\${name}\`, { signal }),
    api.get(\`/pokemon-species/\${name}\`, { signal }),
  ])

  return {
    pokemon: pokemonResponse.data,
    species: speciesResponse.data,
  }
}`}</CodeBlock>

            <Callout>
              <p>
                <strong>Request cleanup.</strong> Each effect creates a fresh{' '}
                <code>AbortController</code>, passes its signal to Axios, and
                aborts it in the cleanup function. Canceled requests and late
                responses are ignored, so switching Pokémon quickly cannot
                overwrite the view with stale data.
              </p>
            </Callout>
          </Section>

          {/* 03 — Artwork resolution */}
          <Section id="artwork">
            <SectionTitle>
              <SectionNumber>03</SectionNumber>
              Artwork resolution
            </SectionTitle>
            <SectionIntro>
              PokéAPI&apos;s list response does not include artwork, so{' '}
              <code>fetchPokemonList</code> maps each result to an{' '}
              <code>id</code>, <code>name</code>, <code>image</code> and{' '}
              <code>fallbackImage</code>. The shared <code>PokemonImage</code>{' '}
              component resolves them in three flat steps:
            </SectionIntro>

            <Steps>
              <li>
                <strong>Primary artwork.</strong>{' '}
                <code>{'https://img.pokemondb.net/artwork/large/${name}.jpg'}</code>{' '}
                is requested first for large, consistently framed
                illustrations.
              </li>
              <li>
                <strong>Official fallback.</strong> If the image fires{' '}
                <code>onError</code>, the component swaps once to{' '}
                <code>
                  {
                    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png'
                  }
                </code>
                , keyed by National Dex number.
              </li>
              <li>
                <strong>Inline placeholder.</strong> If the fallback also
                fails, a flat Pokéball mark is rendered instead of a broken
                image icon, so the layout never collapses.
              </li>
            </Steps>

            <Prose>
              <p>
                The same component is used on index cards and in the detail
                hero. Callers pass a <code>key</code> tied to the Pokémon so
                the fallback state resets when navigating between entries.
                Both artworks sit on a light tile token in either theme so the
                white-backed JPG illustrations keep a clean, deliberate frame.
              </p>
            </Prose>

            <Callout tone="warning">
              <p>
                <strong>Third-party hosts.</strong> The primary artwork host
                does not carry every alternate form. A missing image returns a
                404 and the <code>onError</code> handler moves to the official
                sprite; limiting the swap to one attempt prevents an infinite
                error loop if both hosts are unreachable.
              </p>
            </Callout>
          </Section>

          {/* 04 — Detail view sections */}
          <Section id="detail">
            <SectionTitle>
              <SectionNumber>04</SectionNumber>
              Detail view sections
            </SectionTitle>
            <SectionIntro>
              <code>/pokemon/:name</code> combines the Pokémon and species
              payloads into four flat panels. Above 1100px they sit in two
              columns; below that breakpoint they stack in source order. Live
              examples: <Link to="/pokemon/bulbasaur">Bulbasaur</Link>,{' '}
              <Link to="/pokemon/pikachu">Pikachu</Link> and{' '}
              <Link to="/pokemon/charizard">Charizard</Link>.
            </SectionIntro>

            <TableWrap>
              <Table>
                <thead>
                  <tr>
                    <th scope="col">Panel</th>
                    <th scope="col">Source field</th>
                    <th scope="col">What is displayed</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Base Stats</td>
                    <td>
                      <code>pokemon.stats</code>
                    </td>
                    <td>
                      Six flat bars with numeric values and a summed total.
                      Bars are scaled against 180.
                    </td>
                  </tr>
                  <tr>
                    <td>Abilities</td>
                    <td>
                      <code>pokemon.abilities</code>
                    </td>
                    <td>
                      Slot number, formatted ability name and a{' '}
                      <code>Hidden</code> tag when <code>is_hidden</code> is
                      true.
                    </td>
                  </tr>
                  <tr>
                    <td>Moves</td>
                    <td>
                      <code>pokemon.moves</code>
                    </td>
                    <td>
                      Unique move names, sorted alphabetically and rendered as
                      scrollable chips with a total count.
                    </td>
                  </tr>
                  <tr>
                    <td>Species Info</td>
                    <td>
                      <code>pokemon-species/:name</code>
                    </td>
                    <td>
                      Happiness, capture rate, color, growth rate, habitat,
                      shape and the baby, legendary and mythical flags.
                    </td>
                  </tr>
                </tbody>
              </Table>
            </TableWrap>

            <SubTitle>Stats</SubTitle>
            <Prose>
              <p>
                The six base stats are <code>hp</code>, <code>attack</code>,{' '}
                <code>defense</code>, <code>special-attack</code>,{' '}
                <code>special-defense</code> and <code>speed</code>. Each value
                is printed in monospace next to its bar, and the total row sums
                all six.
              </p>
            </Prose>

            <SubTitle>Abilities</SubTitle>
            <Prose>
              <p>
                Ability names are humanized from their API slugs and shown
                with their slot number. Most species have one or two regular
                abilities; hidden abilities receive a <code>Hidden</code> tag
                so they stand out from the standard list.
              </p>
            </Prose>

            <SubTitle>Moves</SubTitle>
            <Prose>
              <p>
                The raw move list contains duplicate entries for different
                learn methods. The view deduplicates names with a{' '}
                <code>Set</code>, sorts them, and keeps the grid scrollable so
                long lists stay inside the panel.
              </p>
            </Prose>

            <SubTitle>Species metadata</SubTitle>
            <Prose>
              <p>
                Species data comes from the second parallel request. Values
                such as <code>base_happiness</code>,{' '}
                <code>capture_rate</code>, <code>color</code>,{' '}
                <code>growth_rate</code>, <code>habitat</code>,{' '}
                <code>shape</code>, <code>is_baby</code>,{' '}
                <code>is_legendary</code> and <code>is_mythical</code> are
                rendered as a two-column definition list. Missing optional
                values display as an em dash or <code>Unknown</code>.
              </p>
            </Prose>
          </Section>

          {/* 05 — Theme modes */}
          <Section id="themes">
            <SectionTitle>
              <SectionNumber>05</SectionNumber>
              Theme modes
            </SectionTitle>
            <SectionIntro>
              The interface ships two flat palettes defined in{' '}
              <code>src/theme.js</code> — a light ArchWiki-inspired scheme and
              a dark neutral scheme — plus a three-way preference:{' '}
              <code>system</code>, <code>dark</code> or <code>light</code>.
              The switcher lives in the sidebar and the choice is persisted to{' '}
              <code>localStorage</code>.
            </SectionIntro>

            <TableWrap>
              <Table>
                <thead>
                  <tr>
                    <th scope="col">Preference</th>
                    <th scope="col">Stored value</th>
                    <th scope="col">Resolved theme</th>
                    <th scope="col">Behavior</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>System</td>
                    <td>
                      <code>system</code>
                    </td>
                    <td>
                      <code>dark</code> or <code>light</code>
                    </td>
                    <td>
                      Follows <code>prefers-color-scheme</code> and updates
                      live when the OS setting changes.
                    </td>
                  </tr>
                  <tr>
                    <td>Light</td>
                    <td>
                      <code>light</code>
                    </td>
                    <td>
                      <code>light</code>
                    </td>
                    <td>
                      Always uses the light palette, regardless of the OS
                      setting.
                    </td>
                  </tr>
                  <tr>
                    <td>Dark</td>
                    <td>
                      <code>dark</code>
                    </td>
                    <td>
                      <code>dark</code>
                    </td>
                    <td>
                      Always uses the dark palette, regardless of the OS
                      setting.
                    </td>
                  </tr>
                </tbody>
              </Table>
            </TableWrap>

            <Prose>
              <p>
                <code>AppThemeProvider</code> stores the preference under the{' '}
                <code>pokemon-wiki-theme</code> key. For <code>system</code>,
                it subscribes to{' '}
                <code>window.matchMedia(&apos;(prefers-color-scheme: dark)&apos;)</code>{' '}
                and listens for <code>change</code> events; the listener is
                removed in the effect cleanup when the provider unmounts. The
                resolved theme is mirrored to{' '}
                <code>document.documentElement.dataset.theme</code> and passed
                to styled-components&apos; <code>ThemeProvider</code>, so every
                component reads the same tokens.
              </p>
            </Prose>

            <CodeBlock label="System preference listener">{`useEffect(() => {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const handleChange = (event) => {
    setSystemTheme(event.matches ? 'dark' : 'light')
  }

  mediaQuery.addEventListener('change', handleChange)
  return () => mediaQuery.removeEventListener('change', handleChange)
}, [])`}</CodeBlock>

            <Callout>
              <p>
                <strong>Live updates.</strong> Choosing <code>system</code>{' '}
                means the page re-themes the moment the operating system
                switches between light and dark — no reload required. Explicit{' '}
                <code>light</code> or <code>dark</code> choices ignore OS
                changes until <code>system</code> is selected again.
              </p>
            </Callout>

            <Callout tone="warning">
              <p>
                <strong>Zero gradients.</strong> All surfaces, buttons, stat
                bars, skeletons and callouts are solid fills or 1px borders.
                Even the loading indicator is a flat ring, and the index
                skeleton pulses opacity instead of using a shimmer gradient.
              </p>
            </Callout>
          </Section>

          {/* 06 — Author & references */}
          <Section id="author">
            <SectionTitle>
              <SectionNumber>06</SectionNumber>
              Author &amp; references
            </SectionTitle>
            <SectionIntro>
              Pokémon Wiki is designed, built and maintained by Bahruz
              Mammadov (<code>bahruzmammad</code>). Source data is provided by
              PokéAPI; artwork is served by Pokémon Database with official
              sprites as a fallback.
            </SectionIntro>

            <TableWrap>
              <Table>
                <thead>
                  <tr>
                    <th scope="col">Channel</th>
                    <th scope="col">Link</th>
                  </tr>
                </thead>
                <tbody>
                  {AUTHOR.links.map((link) => {
                    const external = link.href.startsWith('http')
                    return (
                      <tr key={link.label}>
                        <td>{link.label}</td>
                        <td>
                          <TableLink
                            href={link.href}
                            {...(external
                              ? { target: '_blank', rel: 'noreferrer' }
                              : {})}
                          >
                            {link.display ?? link.href}
                          </TableLink>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </Table>
            </TableWrap>

            <Callout label="Copyright">
              <p>
                <strong>{AUTHOR.copyright}.</strong> All rights reserved.
              </p>
              <p>
                Pokémon and Pokémon character names are trademarks of
                Nintendo, Creatures Inc. and GAME FREAK inc. This is an
                unofficial, non-commercial reference project. API data is
                provided by PokéAPI.
              </p>
            </Callout>
          </Section>

          {/* 07 — Local development */}
          <Section id="local">
            <SectionTitle>
              <SectionNumber>07</SectionNumber>
              Local development
            </SectionTitle>
            <SectionIntro>
              The project uses Bun for dependency management and scripts in
              this guide; npm works with the equivalent commands. Install
              once, then start Vite&apos;s dev server with hot module reload.
            </SectionIntro>

            <CodeBlock label="Terminal">{`# install dependencies
bun install

# start the dev server at http://localhost:5173
bun run dev

# lint and create a production build
bun run lint
bun run build`}</CodeBlock>

            <Prose>
              <p>
                The production bundle is written to <code>dist/</code> and can
                be previewed locally with <code>bun run preview</code>. Because
                the app uses <code>BrowserRouter</code>, a static host should
                rewrite unknown paths to <code>index.html</code>.
              </p>
            </Prose>
          </Section>
        </Article>

        <Toc aria-label="On this page">
          <TocTitle>On this page</TocTitle>
          <TocList>
            {TOC_ITEMS.map((item) => (
              <li key={item.id}>
                <TocLink href={`#${item.id}`}>{item.label}</TocLink>
              </li>
            ))}
          </TocList>
        </Toc>
      </Layout>
    </>
  )
}

export default WikiPage
