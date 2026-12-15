import { createContext, useContext } from 'react'

// Kept in a plain .js module so the provider file only exports a component
// (keeps React Fast Refresh happy).
const ThemeContext = createContext(null)

export function useThemeMode() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useThemeMode must be used inside AppThemeProvider')
  }

  return context
}

export default ThemeContext
