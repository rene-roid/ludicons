import type { SVGProps } from 'react'

export interface SquareChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: the back chevron winds back, then rushes down into the front one and stops dead just short of touching it;
// the blow knocks the front chevron and the whole button on down, and everything eases back into step.
// All of it rides in the button's group: the front chevron moves only .5u inside it, so it never runs into the wall.
const css = `
.la-square-chevrons-down .la-square-chevrons-down__rear { transform-box: view-box; transform-origin: 12px 11px; }
.la-square-chevrons-down:hover .la-square-chevrons-down__box, .la-square-chevrons-down.la-on .la-square-chevrons-down__box { animation: la-square-chevrons-down-shove .95s both; }
.la-square-chevrons-down:hover .la-square-chevrons-down__rear, .la-square-chevrons-down.la-on .la-square-chevrons-down__rear { animation: la-square-chevrons-down-ram .95s both; }
.la-square-chevrons-down:hover .la-square-chevrons-down__lead, .la-square-chevrons-down.la-on .la-square-chevrons-down__lead { animation: la-square-chevrons-down-knock .95s both; }
@keyframes la-square-chevrons-down-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: translateY(1.6px) scale(0.96, 1.08); animation-timing-function: linear; }
  37% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevrons-down-knock {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 54% { transform: translateY(0.5px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevrons-down-shove {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 54% { transform: translateY(2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chevrons-down .la-square-chevrons-down__box, .la-square-chevrons-down .la-square-chevrons-down__rear, .la-square-chevrons-down .la-square-chevrons-down__lead { animation: none !important; } }
`

export function SquareChevronsDownIcon({ size = 24, animate, className, ...props }: SquareChevronsDownIconProps) {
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
      className={`la-square-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-chevrons-down__box">
        <path className="la-square-chevrons-down__lead" d="m9 14 3 3 3-3" />
        <path className="la-square-chevrons-down__rear" d="m9 8 3 3 3-3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
      </g>
    </svg>
  )
}

export default SquareChevronsDownIcon
