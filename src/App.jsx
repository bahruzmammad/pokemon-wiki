import { Navigate, Route, Routes } from 'react-router-dom'
import styled from 'styled-components'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import VercelObservability from './components/VercelObservability'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PokemonDetailPage from './pages/PokemonDetailPage'
import WikiPage from './pages/WikiPage'

// Layout shell: fixed sidebar on the left, offset main column on the right.
// Under 900px the sidebar becomes a top bar and the offset is removed.
const Main = styled.main`
  min-height: 100vh;
  margin-left: ${({ theme }) => theme.layout.sidebar};
  padding: 44px clamp(20px, 4vw, 52px) 48px;

  @media (max-width: 900px) {
    margin-left: 0;
    padding: 84px 20px 40px;
  }

  @media (max-width: 560px) {
    padding: 76px 16px 36px;
  }
`

const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentMax};
  margin: 0 auto;
`

/**
 * `initialResult` carries build-time prerendered detail data into the first
 * client render of a prerendered Pokémon page; it is undefined in normal SPA
 * navigations, where the page fetches its data as usual.
 */
function App({ initialResult }) {
  return (
    <>
      <Sidebar />
      <Main>
        <Container>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/wiki" element={<WikiPage />} />
            <Route
              path="/pokemon/:name"
              element={<PokemonDetailPage initialResult={initialResult} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
        </Container>
      </Main>
      <VercelObservability />
    </>
  )
}

export default App
