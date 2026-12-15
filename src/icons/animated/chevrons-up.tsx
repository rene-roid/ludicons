import type { SVGProps } from 'react'

export interface ChevronsUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Onward: the pair winds back a little, then the lead chevron runs on up and only fades once it nears the edge; the
// rear one steps forward into its place, and a new one (a prop) slides in from further back to take the rear place.
// The chevrons are 7u apart, so after the step the picture is the static icon again; on the last frame each path hands
// back to its own place and the prop goes, which looks identical.
const css = `
.la-chevrons-up__fx-next { opacity: 0; }
.la-chevrons-up:hover .la-chevrons-up__front, .la-chevrons-up.la-on .la-chevrons-up__front { animation: la-chevrons-up-front 1.1s both; }
.la-chevrons-up:hover .la-chevrons-up__rear, .la-chevrons-up.la-on .la-chevrons-up__rear { animation: la-chevrons-up-rear 1.1s both; }
.la-chevrons-up:hover .la-chevrons-up__fx-next, .la-chevrons-up.la-on .la-chevrons-up__fx-next { animation: la-chevrons-up-next 1.1s both; }
@keyframes la-chevrons-up-front {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in-out; }
  14% { transform: translateY(1.2px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  30% { transform: translateY(-3px); opacity: 1; animation-timing-function: linear; }
  42% { transform: translateY(-4.5px); opacity: 0; animation-timing-function: steps(1, end); }
  42.1%, 99.9% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-chevrons-up-rear {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 18% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  64%, 99.9% { transform: translateY(-7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chevrons-up-next {
  0%, 30% { transform: translateY(4px); opacity: 0; animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  42% { opacity: 1; }
  86%, 99.9% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-up .la-chevrons-up__front, .la-chevrons-up .la-chevrons-up__rear, .la-chevrons-up .la-chevrons-up__fx-next { animation: none !important; } }
`

export function ChevronsUpIcon({ size = 24, animate, className, ...props }: ChevronsUpIconProps) {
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
      className={`la-chevrons-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-up__rear" d="m17 18-5-5-5 5" />
      <path className="la-chevrons-up__front" d="m17 11-5-5-5 5" />
      {/* the chevron that joins at the back: only exists while the pair steps forward */}
      <path className="la-chevrons-up__fx-next" d="m17 18-5-5-5 5" />
    </svg>
  )
}

export default ChevronsUpIcon
