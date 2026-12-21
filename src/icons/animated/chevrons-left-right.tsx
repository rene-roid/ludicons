import type { SVGProps } from 'react'

export interface ChevronsLeftRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both chevrons press toward the centre or spread apart together.
const css = `
.la-chevrons-left-right:hover .la-chevrons-left-right__a, .la-chevrons-left-right.la-on .la-chevrons-left-right__a { animation: la-chevrons-left-right-push-a .68s ease-in-out both; }
.la-chevrons-left-right:hover .la-chevrons-left-right__b, .la-chevrons-left-right.la-on .la-chevrons-left-right__b { animation: la-chevrons-left-right-push-b .68s ease-in-out both; }
@keyframes la-chevrons-left-right-push-a {
  0%, 100% { transform: none; }
  26% { transform: translateX(1px); }
  56% { transform: translateX(-2px); }
}
@keyframes la-chevrons-left-right-push-b {
  0%, 100% { transform: none; }
  26% { transform: translateX(-1px); }
  56% { transform: translateX(2px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left-right .la-chevrons-left-right__a, .la-chevrons-left-right .la-chevrons-left-right__b { animation: none !important; } }
`

export function ChevronsLeftRightIcon({ size = 24, animate, className, ...props }: ChevronsLeftRightIconProps) {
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
      className={`la-chevrons-left-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-left-right__a" d="m9 7-5 5 5 5" />
      <path className="la-chevrons-left-right__b" d="m15 7 5 5-5 5" />
    </svg>
  )
}

export default ChevronsLeftRightIcon
