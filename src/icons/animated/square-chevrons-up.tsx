import type { SVGProps } from 'react'

export interface SquareChevronsUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: the back chevron winds back, then rushes up into the front one and stops dead just short of touching it;
// the blow knocks the front chevron and the whole button on up, and everything eases back into step.
// All of it rides in the button's group: the front chevron moves only .5u inside it, so it never runs into the wall.
const css = `
.la-square-chevrons-up .la-square-chevrons-up__rear { transform-box: view-box; transform-origin: 12px 13px; }
.la-square-chevrons-up:hover .la-square-chevrons-up__box, .la-square-chevrons-up.la-on .la-square-chevrons-up__box { animation: la-square-chevrons-up-shove .95s both; }
.la-square-chevrons-up:hover .la-square-chevrons-up__rear, .la-square-chevrons-up.la-on .la-square-chevrons-up__rear { animation: la-square-chevrons-up-ram .95s both; }
.la-square-chevrons-up:hover .la-square-chevrons-up__lead, .la-square-chevrons-up.la-on .la-square-chevrons-up__lead { animation: la-square-chevrons-up-knock .95s both; }
@keyframes la-square-chevrons-up-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: translateY(-1.6px) scale(0.96, 1.08); animation-timing-function: linear; }
  37% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform: translateY(-1.4px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevrons-up-knock {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 54% { transform: translateY(-0.5px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevrons-up-shove {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 54% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chevrons-up .la-square-chevrons-up__box, .la-square-chevrons-up .la-square-chevrons-up__rear, .la-square-chevrons-up .la-square-chevrons-up__lead { animation: none !important; } }
`

export function SquareChevronsUpIcon({ size = 24, animate, className, ...props }: SquareChevronsUpIconProps) {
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
      className={`la-square-chevrons-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-chevrons-up__box">
        <path className="la-square-chevrons-up__lead" d="m15 10-3-3-3 3" />
        <path className="la-square-chevrons-up__rear" d="m15 16-3-3-3 3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
      </g>
    </svg>
  )
}

export default SquareChevronsUpIcon
