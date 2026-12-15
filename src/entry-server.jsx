import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'
import App from './App.jsx'
import AppThemeProvider from './context/AppThemeProvider.jsx'
import { GlobalStyle } from './GlobalStyle'

/**
 * Build-time renderer used by scripts/prerender.mjs. It renders a route to
 * static HTML with styled-components styles and (for detail pages) accepts
 * the same `initialResult` payload the client reads from the embedded JSON.
 */
export function render(url, { initialResult } = {}) {
  const sheet = new ServerStyleSheet()

  try {
    const html = renderToString(
      <StyleSheetManager sheet={sheet.instance}>
        <AppThemeProvider>
          <GlobalStyle />
          <StaticRouter location={url}>
            <App initialResult={initialResult} />
          </StaticRouter>
        </AppThemeProvider>
      </StyleSheetManager>,
    )

    return { html, styles: sheet.getStyleTags() }
  } finally {
    sheet.seal()
  }
}
