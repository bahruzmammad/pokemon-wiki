import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeProvider as StyledThemeProvider } from 'styled-components'
import { THEME_MODES, THEME_STORAGE_KEY, themes } from '../theme'
import ThemeContext from './themeContext'

const DARK_QUERY = '(prefers-color-scheme: dark)'

// Read a previously saved preference; anything invalid falls back to "system".
// The typeof guard keeps the provider renderable during build-time SSR.
function readStoredPreference() {
  if (typeof window === 'undefined') return 'system'

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return THEME_MODES.includes(stored) ? stored : 'system'
  } catch {
    // Storage can be blocked (private mode); the in-memory default still works.
    return 'system'
  }
}

function readSystemTheme() {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

/**
 * Owns the "system" | "dark" | "light" preference and feeds the resolved
 * palette to styled-components. "system" tracks OS changes live via matchMedia.
 */
function AppThemeProvider({ children }) {
  const [preference, setPreferenceState] = useState(readStoredPreference)
  const [systemTheme, setSystemTheme] = useState(readSystemTheme)

  // Keep "system" in sync with the OS while the app is open, and remove the
  // listener on unmount so no stale handlers remain.
  useEffect(() => {
    const mediaQuery = window.matchMedia(DARK_QUERY)
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Optional polish: mirror preference changes made in other browser tabs.
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== THEME_STORAGE_KEY) return
      setPreferenceState(
        THEME_MODES.includes(event.newValue) ? event.newValue : 'system',
      )
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const resolvedTheme = preference === 'system' ? systemTheme : preference
  const theme = themes[resolvedTheme]

  // Expose the resolved theme on <html> for native controls and debugging,
  // and keep the browser chrome color in sync with the active background.
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = resolvedTheme
    root.style.colorScheme = resolvedTheme

    const themeColorMeta = document.querySelector('meta[name="theme-color"]')
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', themes[resolvedTheme].colors.bg)
    }
  }, [resolvedTheme])

  // Persist explicit choices; "system" is persisted as-is so OS changes apply.
  const setPreference = useCallback((mode) => {
    if (!THEME_MODES.includes(mode)) return

    setPreferenceState(mode)

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode)
    } catch {
      // Persisting is best-effort; the active session still switches.
    }
  }, [])

  const value = useMemo(
    () => ({ preference, resolvedTheme, setPreference }),
    [preference, resolvedTheme, setPreference],
  )

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  )
}

export default AppThemeProvider
