import type { SVGProps } from 'react'

export interface ChevronsRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Onward: the pair winds back a little, then the lead chevron runs on right and fades as it nears the edge; the rear one
// steps up into its place, and a new one slides in behind it.
// The chevrons are 7u apart, so after the step the picture is the static icon again; on the last frame each path hands
// back to its own place, which looks identical.
const css = `
.la-chevrons-right:hover .la-chevrons-right__front, .la-chevrons-right.la-on .la-chevrons-right__front { animation: la-chevrons-right-front .85s both; }
.la-chevrons-right:hover .la-chevrons-right__rear, .la-chevrons-right.la-on .la-chevrons-right__rear { animation: la-chevrons-right-rear .85s both; }
@keyframes la-chevrons-right-front {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  12% { transform: translateX(-1.2px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  28% { transform: translateX(4px); opacity: 0; }
  28.1%, 30% { transform: translateX(-9.5px); opacity: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  72%, 99.9% { transform: translateX(-7px); opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-chevrons-right-rear {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 18% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  50%, 99.9% { transform: translateX(7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right .la-chevrons-right__front, .la-chevrons-right .la-chevrons-right__rear { animation: none !important; } }
`

export function ChevronsRightIcon({ size = 24, animate, className, ...props }: ChevronsRightIconProps) {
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
      className={`la-chevrons-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-right__rear" d="m6 17 5-5-5-5" />
      <path className="la-chevrons-right__front" d="m13 17 5-5-5-5" />
    </svg>
  )
}

export default ChevronsRightIcon
