import type { SVGProps } from 'react'

export interface ChevronsDownUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both chevrons press toward the centre or spread apart together.
const css = `
.la-chevrons-down-up:hover .la-chevrons-down-up__a, .la-chevrons-down-up.la-on .la-chevrons-down-up__a { animation: la-chevrons-down-up-push-a .68s ease-in-out both; }
.la-chevrons-down-up:hover .la-chevrons-down-up__b, .la-chevrons-down-up.la-on .la-chevrons-down-up__b { animation: la-chevrons-down-up-push-b .68s ease-in-out both; }
@keyframes la-chevrons-down-up-push-a {
  0%, 100% { transform: none; }
  26% { transform: translateY(-1px); }
  56% { transform: translateY(1.45px); }
}
@keyframes la-chevrons-down-up-push-b {
  0%, 100% { transform: none; }
  26% { transform: translateY(1px); }
  56% { transform: translateY(-1.45px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down-up .la-chevrons-down-up__a, .la-chevrons-down-up .la-chevrons-down-up__b { animation: none !important; } }
`

export function ChevronsDownUpIcon({ size = 24, animate, className, ...props }: ChevronsDownUpIconProps) {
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
      className={`la-chevrons-down-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-down-up__a" d="m7 4 5 5 5-5" />
      <path className="la-chevrons-down-up__b" d="m7 20 5-5 5 5" />
    </svg>
  )
}

export default ChevronsDownUpIcon
