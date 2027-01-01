import type { SystemTab } from './home'
import type { ScreenId } from './pages/screens'

/** One screen for each point of a homepage tab, in the same order. */
export const SYSTEM_SCREENS: Record<SystemTab['id'], ScreenId[]> = {
  job: ['film-quote', 'film-stages', 'film-invoice'],
  modes: ['film-air', 'film-sea', 'film-modes'],
  customers: ['film-shipment', 'film-pay', 'film-track'],
  vendors: ['film-vendor-jobs', 'film-vendor-invoice', 'film-vendor-due'],
  profit: ['film-profit', 'film-costing', 'film-accounts'],
}
