import styled from 'styled-components'

// Flat bordered container shared by detail panels and loading shells.
const Section = styled.section`
  padding: 22px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};

  @media (max-width: 560px) {
    padding: 18px;
  }
`

const Header = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};
`

const Title = styled.h2`
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

const Hint = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};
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
