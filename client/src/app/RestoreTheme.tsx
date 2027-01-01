import { useLayoutEffect } from 'react'
import { useTheme } from './theme-context'

/** Must sit inside the same Suspense boundary as the pages. */
export function RestoreTheme() {
  const { restoreTheme } = useTheme()
  useLayoutEffect(restoreTheme, [restoreTheme])
  return null
}
