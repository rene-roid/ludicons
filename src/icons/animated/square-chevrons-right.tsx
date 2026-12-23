import type { SVGProps } from 'react'

export interface SquareChevronsRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: the back chevron winds back, then rushes right into the front one and stops dead just short of touching it;
// the blow knocks the front chevron and the whole button on right, and everything eases back into step.
// All of it rides in the button's group: the front chevron moves only .5u inside it, so it never runs into the wall.
const css = `
.la-square-chevrons-right .la-square-chevrons-right__rear { transform-box: view-box; transform-origin: 11px 12px; }
.la-square-chevrons-right:hover .la-square-chevrons-right__box, .la-square-chevrons-right.la-on .la-square-chevrons-right__box { animation: la-square-chevrons-right-shove .95s both; }
.la-square-chevrons-right:hover .la-square-chevrons-right__rear, .la-square-chevrons-right.la-on .la-square-chevrons-right__rear { animation: la-square-chevrons-right-ram .95s both; }
.la-square-chevrons-right:hover .la-square-chevrons-right__lead, .la-square-chevrons-right.la-on .la-square-chevrons-right__lead { animation: la-square-chevrons-right-knock .95s both; }
@keyframes la-square-chevrons-right-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: translateX(1.6px) scale(1.08, 0.96); animation-timing-function: linear; }
  37% { transform: translateX(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform: translateX(1.4px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevrons-right-knock {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 54% { transform: translateX(0.5px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevrons-right-shove {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 54% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chevrons-right .la-square-chevrons-right__box, .la-square-chevrons-right .la-square-chevrons-right__rear, .la-square-chevrons-right .la-square-chevrons-right__lead { animation: none !important; } }
`

export function SquareChevronsRightIcon({ size = 24, animate, className, ...props }: SquareChevronsRightIconProps) {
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
      className={`la-square-chevrons-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-chevrons-right__box">
        <path className="la-square-chevrons-right__lead" d="m14 15 3-3-3-3" />
        <path className="la-square-chevrons-right__rear" d="m8 15 3-3-3-3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
      </g>
    </svg>
  )
}

export default SquareChevronsRightIcon
