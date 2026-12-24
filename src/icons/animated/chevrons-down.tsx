import { type SVGProps } from 'react'

export interface ChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: both chevrons draw back, the front one shoots down, the back one catches it up, and together they glide
// home.
const css = `
.la-chevrons-down:hover .la-chevrons-down__front, .la-chevrons-down.la-on .la-chevrons-down__front { animation: la-chevrons-down-front 0.9s both; }
.la-chevrons-down:hover .la-chevrons-down__back, .la-chevrons-down.la-on .la-chevrons-down__back { animation: la-chevrons-down-back 0.9s both; }
@keyframes la-chevrons-down-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38.89%, 62.22% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; }
}
@keyframes la-chevrons-down-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67%, 32.22% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  54.44%, 62.22% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down .la-chevrons-down__front, .la-chevrons-down .la-chevrons-down__back { animation: none !important; } }
`

export function ChevronsDownIcon({ size = 24, animate, className, ...props }: ChevronsDownIconProps) {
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
      className={`la-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-down__front" d="m7 13 5 5 5-5" />
      <path className="la-chevrons-down__back" d="m7 6 5 5 5-5" />
    </svg>
  )
}

export default ChevronsDownIcon
