import { useCallback, useState, type ReactNode } from 'react'
import { readTheme, writeTheme, type Theme } from '../theme'
import { ThemeContext } from './theme-context'

type Props = { children: ReactNode; prerendered: boolean }

export function ThemeProvider({ children, prerendered }: Props) {
  // Prerendered HTML is always light, so the first render must be light too.
  // A saved dark choice is painted by the inline script in the page, then
  // confirmed by RestoreTheme once React is attached.
  const [theme, setTheme] = useState<Theme>(() => (prerendered ? 'light' : readTheme()))

  const restoreTheme = useCallback(() => setTheme(readTheme()), [])

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    writeTheme(next)
    setTheme(next)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, restoreTheme }}>
      <div className={`lf-page lf-theme-${theme}`} suppressHydrationWarning>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}
