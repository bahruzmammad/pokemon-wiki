import { useState } from 'react'
import styled from 'styled-components'
import Pokeball from './Pokeball'

const Placeholder = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: ${({ theme }) => theme.colors.textDim};
  opacity: 0.55;
`

function PokemonImage({ src, fallbackSrc, alt, className, loading = 'lazy' }) {
  const [currentSrc, setCurrentSrc] = useState(src)
  const [failed, setFailed] = useState(false)

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc)
      return
    }
    setFailed(true)
  }

  if (failed) {
    return (
      <Placeholder className={className} role="img" aria-label={alt}>
        <Pokeball size={44} />
      </Placeholder>
    )
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={handleError}
    />
  )
}

export default PokemonImage
