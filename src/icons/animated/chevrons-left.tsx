import type { SVGProps } from 'react'

export interface ChevronsLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Onward: the pair winds back a little, then the lead chevron runs on left and only fades once it nears the edge; the
// rear one steps up into its place, and a new one (a prop) slides in from further back to take the rear place.
// The chevrons are 7u apart, so after the step the picture is the static icon again; on the last frame each path hands
// back to its own place and the prop goes, which looks identical.
const css = `
.la-chevrons-left__fx-next { opacity: 0; }
.la-chevrons-left:hover .la-chevrons-left__front, .la-chevrons-left.la-on .la-chevrons-left__front { animation: la-chevrons-left-front 1.1s both; }
.la-chevrons-left:hover .la-chevrons-left__rear, .la-chevrons-left.la-on .la-chevrons-left__rear { animation: la-chevrons-left-rear 1.1s both; }
.la-chevrons-left:hover .la-chevrons-left__fx-next, .la-chevrons-left.la-on .la-chevrons-left__fx-next { animation: la-chevrons-left-next 1.1s both; }
@keyframes la-chevrons-left-front {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  14% { transform: translateX(1.2px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  30% { transform: translateX(-3px); opacity: 1; animation-timing-function: linear; }
  42% { transform: translateX(-4.5px); opacity: 0; animation-timing-function: steps(1, end); }
  42.1%, 99.9% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-chevrons-left-rear {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 18% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  64%, 99.9% { transform: translateX(-7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chevrons-left-next {
  0%, 30% { transform: translateX(4px); opacity: 0; animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  42% { opacity: 1; }
  86%, 99.9% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left .la-chevrons-left__front, .la-chevrons-left .la-chevrons-left__rear, .la-chevrons-left .la-chevrons-left__fx-next { animation: none !important; } }
`

export function ChevronsLeftIcon({ size = 24, animate, className, ...props }: ChevronsLeftIconProps) {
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
      className={`la-chevrons-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-left__rear" d="m18 17-5-5 5-5" />
      <path className="la-chevrons-left__front" d="m11 17-5-5 5-5" />
      {/* the chevron that joins at the back: only exists while the pair steps forward */}
      <path className="la-chevrons-left__fx-next" d="m18 17-5-5 5-5" />
    </svg>
  )
}

export default ChevronsLeftIcon
