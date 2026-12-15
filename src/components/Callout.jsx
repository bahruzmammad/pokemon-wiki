import styled from 'styled-components'

// ArchWiki-style documentation callout. `tone` only changes the accent strip,
// icon and label; the box itself stays a flat 1px-bordered neutral surface.
const Box = styled.aside`
  display: flex;
  gap: 12px;
  margin-top: 18px;
  padding: 13px 15px;
  border: 1px solid ${({ theme }) => theme.colors.borderSoft};
  border-left: 3px solid
    ${({ $tone, theme }) =>
      $tone === 'warning' ? theme.colors.warning : theme.colors.accent};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.bgSecondary};
`

const Icon = styled.span`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  border: 1px solid
    ${({ $tone, theme }) =>
      $tone === 'warning' ? theme.colors.warningBorder : theme.colors.accentBorder};
  border-radius: 50%;
  background: ${({ $tone, theme }) =>
    $tone === 'warning' ? theme.colors.warningSoft : theme.colors.accentSoft};
  color: ${({ $tone, theme }) =>
    $tone === 'warning' ? theme.colors.warning : theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
`

const Content = styled.div`
  min-width: 0;
  font-size: 0.875rem;
  line-height: 1.68;
  color: ${({ theme }) => theme.colors.textSecondary};

  p + p {
    margin-top: 8px;
  }

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
  }
`

const Label = styled.span`
  display: block;
  margin-bottom: 2px;
  font-size: 0.78rem;
  font-weight: 600;
  color: ${({ $tone, theme }) =>
    $tone === 'warning' ? theme.colors.warning : theme.colors.accent};
`

function Callout({ tone = 'note', label, children }) {
  const isWarning = tone === 'warning'

  return (
    <Box $tone={tone} role="note">
      <Icon $tone={tone} aria-hidden="true">
        {isWarning ? '!' : 'i'}
      </Icon>
      <Content>
        <Label $tone={tone}>{label ?? (isWarning ? 'Warning' : 'Note')}</Label>
        {children}
      </Content>
    </Box>
  )
}

export default Callout
