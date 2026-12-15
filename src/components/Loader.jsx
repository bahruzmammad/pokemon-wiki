import styled from 'styled-components'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 72px 24px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;
`

// Flat ring spinner: a 1px-based border with one accent edge, no gradients.
const Spinner = styled.span`
  width: 26px;
  height: 26px;
  border: 2px solid ${({ theme }) => theme.colors.borderSoft};
  border-top-color: ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  animation: loader-spin 0.8s linear infinite;

  @keyframes loader-spin {
    to {
      transform: rotate(360deg);
    }
  }
`

function Loader({ label = 'Loading Pokémon…' }) {
  return (
    <Wrapper role="status" aria-live="polite">
      <Spinner aria-hidden="true" />
      <span>{label}</span>
    </Wrapper>
  )
}

export default Loader
