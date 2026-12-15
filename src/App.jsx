import { Navigate, Route, Routes } from 'react-router-dom'
import styled from 'styled-components'
import Sidebar from './components/Sidebar'
import HomePage from './pages/HomePage'
import PokemonDetailPage from './pages/PokemonDetailPage'
import NotFoundPage from './pages/NotFoundPage'

const Main = styled.main`
  min-height: 100vh;
  margin-left: ${({ theme }) => theme.layout.sidebar};
  padding: clamp(28px, 4.5vw, 56px) clamp(20px, 4vw, 56px) 80px;

  @media (max-width: 900px) {
    margin-left: ${({ theme }) => theme.layout.sidebarCompact};
    padding: 28px 20px 64px;
  }
`

const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentMax};
  margin: 0 auto;
`

function App() {
  return (
    <>
      <Sidebar />
      <Main>
        <Container>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/pokemon/:name" element={<PokemonDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
      </Main>
    </>
  )
}

export default App
