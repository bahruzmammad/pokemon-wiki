import styled from 'styled-components'
import Pokeball from './Pokeball'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 80px 24px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
`

const Ball = styled(Pokeball)`
  animation: loader-spin 1.8s linear infinite;
  filter: drop-shadow(0 0 20px rgba(255, 203, 5, 0.35));

  @keyframes loader-spin {
    to {
      transform: rotate(360deg);
    }
  }
`

function Loader({ label = 'Loading Pokémon…' }) {
  return (
    <Wrapper role="status" aria-live="polite">
      <Ball size={54} />
      <span>{label}</span>
    </Wrapper>
  )
}

export default Loader
