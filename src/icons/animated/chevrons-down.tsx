import type { SVGProps } from 'react'

export interface ChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Onward: the pair winds back a little, then the lead chevron runs on down and fades as it nears the edge; the rear one
// steps up into its place, and a new one slides in behind it.
// The chevrons are 7u apart, so after the step the picture is the static icon again; on the last frame each path hands
// back to its own place, which looks identical.
const css = `
.la-chevrons-down:hover .la-chevrons-down__front, .la-chevrons-down.la-on .la-chevrons-down__front { animation: la-chevrons-down-front .85s both; }
.la-chevrons-down:hover .la-chevrons-down__rear, .la-chevrons-down.la-on .la-chevrons-down__rear { animation: la-chevrons-down-rear .85s both; }
@keyframes la-chevrons-down-front {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  12% { transform: translateY(-1.2px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  28% { transform: translateY(4px); opacity: 0; }
  28.1%, 30% { transform: translateY(-9.5px); opacity: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  72%, 99.9% { transform: translateY(-7px); opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-chevrons-down-rear {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 18% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  50%, 99.9% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down .la-chevrons-down__front, .la-chevrons-down .la-chevrons-down__rear { animation: none !important; } }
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
      <path className="la-chevrons-down__rear" d="m7 6 5 5 5-5" />
      <path className="la-chevrons-down__front" d="m7 13 5 5 5-5" />
    </svg>
  )
}

export default ChevronsDownIcon
