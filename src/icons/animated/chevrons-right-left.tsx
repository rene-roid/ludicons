import type { SVGProps } from 'react'

export interface ChevronsRightLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Both chevrons press toward the centre or spread apart together.
const css = `
.la-chevrons-right-left:hover .la-chevrons-right-left__a, .la-chevrons-right-left.la-on .la-chevrons-right-left__a { animation: la-chevrons-right-left-push-a .68s ease-in-out both; }
.la-chevrons-right-left:hover .la-chevrons-right-left__b, .la-chevrons-right-left.la-on .la-chevrons-right-left__b { animation: la-chevrons-right-left-push-b .68s ease-in-out both; }
@keyframes la-chevrons-right-left-push-a {
  0%, 100% { transform: none; }
  26% { transform: translateX(-1px); }
  56% { transform: translateX(1.45px); }
}
@keyframes la-chevrons-right-left-push-b {
  0%, 100% { transform: none; }
  26% { transform: translateX(1px); }
  56% { transform: translateX(-1.45px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right-left .la-chevrons-right-left__a, .la-chevrons-right-left .la-chevrons-right-left__b { animation: none !important; } }
`

export function ChevronsRightLeftIcon({ size = 24, animate, className, ...props }: ChevronsRightLeftIconProps) {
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
      className={`la-chevrons-right-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-right-left__a" d="m4 17 5-5-5-5" />
      <path className="la-chevrons-right-left__b" d="m20 17-5-5 5-5" />
    </svg>
  )
}

export default ChevronsRightLeftIcon
