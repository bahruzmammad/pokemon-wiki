import styled from 'styled-components'

// Flat code listing used by the wiki. Inline code keeps its own chip style;
// code inside <pre> resets to plain monospace text with horizontal scrolling.
const Figure = styled.figure`
  margin-top: 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.codeBlockBg};
  overflow: hidden;
`

const Caption = styled.figcaption`
  padding: 7px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSoft};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textTertiary};
`

const Pre = styled.pre`
  margin: 0;
  padding: 14px 16px;
  overflow-x: auto;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.text};
  tab-size: 2;

  code {
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    color: inherit;
    font-size: inherit;
    overflow-wrap: normal;
    white-space: pre;
  }
`

function CodeBlock({ label, children }) {
  return (
    <Figure>
      {label && <Caption>{label}</Caption>}
      <Pre>
        <code>{children}</code>
      </Pre>
    </Figure>
  )
}

export default CodeBlock
