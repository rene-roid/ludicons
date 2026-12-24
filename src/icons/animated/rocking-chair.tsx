import { type SVGProps } from 'react'

export interface RockingChairIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It rocks: the chair leans back on its curved runners, rolls forward, back and forward again, a little less each
// time, and comes to rest. The pivot is the centre of the runners' curve, so they stay on the floor.
const css = `
.la-rocking-chair .la-rocking-chair__chair { transform-box: view-box; transform-origin: 12px 7px; }
.la-rocking-chair:hover .la-rocking-chair__chair, .la-rocking-chair.la-on .la-rocking-chair__chair { animation: la-rocking-chair-chair 1.15s both; }
@keyframes la-rocking-chair-chair {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.39% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39.13% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78.26% { transform: rotate(2.2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rocking-chair .la-rocking-chair__chair { animation: none !important; } }
`

export function RockingChairIcon({ size = 24, animate, className, ...props }: RockingChairIconProps) {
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
      className={`la-rocking-chair${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rocking-chair__chair">
        <path d="m15 13 3.708 7.416" />
        <path d="M3 19a15 15 0 0 0 18 0" />
        <path d="m3 2 3.21 9.633A2 2 0 0 0 8.109 13H18" />
        <path d="m9 13-3.708 7.416" />
      </g>
    </svg>
  )
}

export default RockingChairIcon
