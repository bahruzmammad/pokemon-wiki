import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { GlobalStyle } from './GlobalStyle'
import AppThemeProvider from './context/AppThemeProvider.jsx'

// Prerendered Pokémon pages embed their pruned payload in a JSON script tag.
// Reading it here lets the first client render show the same content as the
// static HTML immediately, without a duplicate API request.
function readPrefetchedDetail() {
  const node = document.getElementById('__POKEMON_PREFETCH__')
  if (!node) return undefined

  try {
    const parsed = JSON.parse(node.textContent)
    if (parsed?.name && parsed?.data?.pokemon && parsed?.data?.species) {
      return { name: parsed.name, data: parsed.data, error: '' }
    }
  } catch {
    // Malformed or missing payload: fall back to the normal client fetch.
  }

  return undefined
}

const prefetchedDetail = readPrefetchedDetail()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* AppThemeProvider supplies the active light/dark palette to styled-components */}
    <AppThemeProvider>
      <GlobalStyle />
      <BrowserRouter>
        <App initialResult={prefetchedDetail} />
      </BrowserRouter>
    </AppThemeProvider>
  </StrictMode>,
)
