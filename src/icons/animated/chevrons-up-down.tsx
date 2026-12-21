import type { SVGProps } from 'react'

export interface ChevronsUpDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both chevrons press toward the centre or spread apart together.
const css = `
.la-chevrons-up-down:hover .la-chevrons-up-down__a, .la-chevrons-up-down.la-on .la-chevrons-up-down__a { animation: la-chevrons-up-down-push-a .68s ease-in-out both; }
.la-chevrons-up-down:hover .la-chevrons-up-down__b, .la-chevrons-up-down.la-on .la-chevrons-up-down__b { animation: la-chevrons-up-down-push-b .68s ease-in-out both; }
@keyframes la-chevrons-up-down-push-a {
  0%, 100% { transform: none; }
  26% { transform: translateY(1px); }
  56% { transform: translateY(-2px); }
}
@keyframes la-chevrons-up-down-push-b {
  0%, 100% { transform: none; }
  26% { transform: translateY(-1px); }
  56% { transform: translateY(2px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-up-down .la-chevrons-up-down__a, .la-chevrons-up-down .la-chevrons-up-down__b { animation: none !important; } }
`

export function ChevronsUpDownIcon({ size = 24, animate, className, ...props }: ChevronsUpDownIconProps) {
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
      className={`la-chevrons-up-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-up-down__a" d="m7 9 5-5 5 5" />
      <path className="la-chevrons-up-down__b" d="m7 15 5 5 5-5" />
    </svg>
  )
}

export default ChevronsUpDownIcon
