import type { ScreenId } from '../../content/pages/screens'
import { ShotView } from '../shot/Shot'

export type { ScreenId }

/** A KingFisher screen. The one at the top of a page keeps playing. */
export function Screen({ id, priority, now }: { id: ScreenId; priority?: boolean; now?: boolean }) {
  return <ShotView id={id} loop={priority} now={now} />
}
