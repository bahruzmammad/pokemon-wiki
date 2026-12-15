import styled from 'styled-components'

const Section = styled.section`
  position: relative;
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: linear-gradient(
    160deg,
    rgba(28, 37, 64, 0.72),
    rgba(16, 22, 37, 0.88)
  );
  box-shadow: ${({ theme }) => theme.shadows.card};
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    background: radial-gradient(
      circle at 100% 0%,
      rgba(255, 203, 5, 0.06),
      transparent 45%
    );
  }
`

const Header = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
`

const Title = styled.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.02rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 10px ${({ theme }) => theme.colors.accentStrong};
  }
`

const Hint = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textDim};
  white-space: nowrap;
`

function Panel({ title, hint, children, ...rest }) {
  return (
    <Section {...rest}>
      {title && (
        <Header>
          <Title>{title}</Title>
          {hint != null && <Hint>{hint}</Hint>}
        </Header>
      )}
      {children}
    </Section>
  )
}

export default Panel
