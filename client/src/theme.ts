export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'kf-theme'

/** Light is the default. A visitor's own choice is remembered. */
export function readTheme(): Theme {
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'dark') return 'dark'
  } catch {
    /* private mode */
  }
  return 'light'
}

export function writeTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* private mode */
  }
}
