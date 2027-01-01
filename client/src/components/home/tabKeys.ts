import type { KeyboardEvent } from 'react'

/** Arrow, Home and End keys move between tabs, as screen reader users expect. */
export function moveTab(event: KeyboardEvent, current: number, count: number, select: (i: number) => void) {
  const next = {
    ArrowRight: (current + 1) % count,
    ArrowLeft: (current - 1 + count) % count,
    Home: 0,
    End: count - 1,
  }[event.key]
  if (next === undefined) return
  event.preventDefault()
  select(next)
  const tabs = event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')
  tabs[next]?.focus()
}
