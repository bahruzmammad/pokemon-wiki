import styled from 'styled-components'

const Svg = styled.svg`
  display: block;
  flex-shrink: 0;
`

function Pokeball({ size = 48, className, ...rest }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <circle cx="50" cy="50" r="46" fill="#f8fafc" />
      <path d="M4 50a46 46 0 0 1 92 0Z" fill="#e3350d" />
      <rect x="4" y="45.5" width="92" height="9" fill="#0b0f1a" />
      <circle cx="50" cy="50" r="18" fill="#0b0f1a" />
      <circle cx="50" cy="50" r="11" fill="#f8fafc" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(11, 15, 26, 0.35)" strokeWidth="2" />
    </Svg>
  )
}

export default Pokeball
