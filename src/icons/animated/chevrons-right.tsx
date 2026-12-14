import type { SVGProps } from 'react'

export interface ChevronsRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Onward: the pair winds back a little, then the lead chevron runs on right and only fades once it nears the edge; the
// rear one steps up into its place, and a new one (a prop) slides in from further back to take the rear place.
// The chevrons are 7u apart, so after the step the picture is the static icon again; on the last frame each path hands
// back to its own place and the prop goes, which looks identical.
const css = `
.la-chevrons-right__fx-next { opacity: 0; }
.la-chevrons-right:hover .la-chevrons-right__front, .la-chevrons-right.la-on .la-chevrons-right__front { animation: la-chevrons-right-front 1s both; }
.la-chevrons-right:hover .la-chevrons-right__rear, .la-chevrons-right.la-on .la-chevrons-right__rear { animation: la-chevrons-right-rear 1s both; }
.la-chevrons-right:hover .la-chevrons-right__fx-next, .la-chevrons-right.la-on .la-chevrons-right__fx-next { animation: la-chevrons-right-next 1s both; }
@keyframes la-chevrons-right-front {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  12% { transform: translateX(-1.2px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  24% { transform: translateX(3px); opacity: 1; animation-timing-function: linear; }
  34% { transform: translateX(4.5px); opacity: 0; animation-timing-function: steps(1, end); }
  34.1%, 99.9% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-chevrons-right-rear {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 16% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  48%, 99.9% { transform: translateX(7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chevrons-right-next {
  0%, 26% { transform: translateX(-4px); opacity: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  36% { opacity: 1; }
  80%, 99.9% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right .la-chevrons-right__front, .la-chevrons-right .la-chevrons-right__rear, .la-chevrons-right .la-chevrons-right__fx-next { animation: none !important; } }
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
      {/* the chevron that joins at the back: only exists while the pair steps forward */}
      <path className="la-chevrons-right__fx-next" d="m6 17 5-5-5-5" />
    </svg>
  )
}

export default ChevronsRightIcon
