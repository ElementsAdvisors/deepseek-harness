import { FishLogo } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'

/**
 * Render the brand mark with the presentation requested by its host surface.
 * @param props - Host-supplied mark presentation.
 * @returns the brand mark.
 */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps) {
  return <FishLogo size={size} />
}

/**
 * Render the brand name as text rather than artwork, so the product name stays a
 * single source of truth and inherits the surrounding typography.
 * @returns the brand name element.
 */
export function OfficialBrandName() {
  return (
    <span style={{ fontWeight: 700, fontSize: '1em', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>
      Elements Intelligence
    </span>
  )
}
