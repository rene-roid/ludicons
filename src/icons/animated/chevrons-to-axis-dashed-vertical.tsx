import type { SVGProps } from 'react'

export interface ChevronsToAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both chevrons press toward the centre or spread apart together.
const css = `
.la-chevrons-to-axis-dashed-vertical:hover .la-chevrons-to-axis-dashed-vertical__a, .la-chevrons-to-axis-dashed-vertical.la-on .la-chevrons-to-axis-dashed-vertical__a { animation: la-chevrons-to-axis-dashed-vertical-push-a .68s ease-in-out both; }
.la-chevrons-to-axis-dashed-vertical:hover .la-chevrons-to-axis-dashed-vertical__b, .la-chevrons-to-axis-dashed-vertical.la-on .la-chevrons-to-axis-dashed-vertical__b { animation: la-chevrons-to-axis-dashed-vertical-push-b .68s ease-in-out both; }
@keyframes la-chevrons-to-axis-dashed-vertical-push-a {
  0%, 100% { transform: none; }
  26% { transform: translateX(-1px); }
  56% { transform: translateX(1.65px); }
}
@keyframes la-chevrons-to-axis-dashed-vertical-push-b {
  0%, 100% { transform: none; }
  26% { transform: translateX(1px); }
  56% { transform: translateX(-1.65px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__a, .la-chevrons-to-axis-dashed-vertical .la-chevrons-to-axis-dashed-vertical__b { animation: none !important; } }
`

export function ChevronsToAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: ChevronsToAxisDashedVerticalIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-chevrons-to-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 14v2" />
      <path d="M12 20v2" />
      <path d="M12 2v2" />
      <path d="M12 8v2" />
      <path className="la-chevrons-to-axis-dashed-vertical__a" d="m3 8 4 4-4 4" />
      <path className="la-chevrons-to-axis-dashed-vertical__b" d="m21 8-4 4 4 4" />
    </svg>
  )
}

export default ChevronsToAxisDashedVerticalIcon
