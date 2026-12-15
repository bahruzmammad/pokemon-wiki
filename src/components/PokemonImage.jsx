import { useState } from 'react'
import styled from 'styled-components'
import Pokeball from './Pokeball'

const Placeholder = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: ${({ theme }) => theme.colors.textTertiary};
`

/**
 * Two-step artwork fallback: primary host -> official sprite -> inline mark.
 * State is local because onError is a browser event; callers pass a key tied
 * to the Pokémon so the component remounts when the entry changes.
 */
function PokemonImage({
  src,
  fallbackSrc,
  alt,
  className,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}) {
  const [currentSrc, setCurrentSrc] = useState(src)
  const [failed, setFailed] = useState(false)

  const handleError = () => {
    // Swap to the fallback exactly once, otherwise a broken fallback would loop.
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc)
      return
    }

    setFailed(true)
  }

  if (failed) {
    return (
      <Placeholder className={className} role="img" aria-label={alt}>
        <Pokeball size={40} />
      </Placeholder>
    )
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={handleError}
    />
  )
}

export default PokemonImage
