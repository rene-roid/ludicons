import type { SVGProps } from 'react'

export interface ChevronsFromAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both chevrons press toward the centre or spread apart together.
const css = `
.la-chevrons-from-axis-vertical:hover .la-chevrons-from-axis-vertical__a, .la-chevrons-from-axis-vertical.la-on .la-chevrons-from-axis-vertical__a { animation: la-chevrons-from-axis-vertical-push-a .68s ease-in-out both; }
.la-chevrons-from-axis-vertical:hover .la-chevrons-from-axis-vertical__b, .la-chevrons-from-axis-vertical.la-on .la-chevrons-from-axis-vertical__b { animation: la-chevrons-from-axis-vertical-push-b .68s ease-in-out both; }
@keyframes la-chevrons-from-axis-vertical-push-a {
  0%, 100% { transform: none; }
  26% { transform: translateX(1px); }
  56% { transform: translateX(-1.65px); }
}
@keyframes la-chevrons-from-axis-vertical-push-b {
  0%, 100% { transform: none; }
  26% { transform: translateX(-1px); }
  56% { transform: translateX(1.65px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-from-axis-vertical .la-chevrons-from-axis-vertical__a, .la-chevrons-from-axis-vertical .la-chevrons-from-axis-vertical__b { animation: none !important; } }
`

export function ChevronsFromAxisVerticalIcon({ size = 24, animate, className, ...props }: ChevronsFromAxisVerticalIconProps) {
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
      className={`la-chevrons-from-axis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2v20" />
      <path className="la-chevrons-from-axis-vertical__a" d="m7 8-4 4 4 4" />
      <path className="la-chevrons-from-axis-vertical__b" d="m17 8 4 4-4 4" />
    </svg>
  )
}

export default ChevronsFromAxisVerticalIcon
