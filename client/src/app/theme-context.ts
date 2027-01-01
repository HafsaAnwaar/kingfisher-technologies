import { createContext, useContext } from 'react'
import type { Theme } from '../theme'

export type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
  restoreTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used within ThemeProvider')
  return value
}
