/** Static brand mark for the running Chat status. */
import { FishLogo } from '@deepseek-ai/dsh-client-ui-primitives/client'
import css from './ChatView.module.css'

/**
 * Render the decorative running icon.
 *
 * Upstream drew an animated whale-tail mask (an APNG driven through
 * `mask-image`) while a turn is generating. That asset is upstream brand
 * artwork, so this fork shows the static brand mark instead; the shimmering
 * status text beside it still communicates activity.
 * @returns the static mark element.
 */
export function RunningWhaleTail() {
  return (
    <span className={css.runningIcon} aria-hidden="true">
      <FishLogo size={14} />
    </span>
  )
}
