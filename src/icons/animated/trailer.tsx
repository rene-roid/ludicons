import type { SVGProps } from 'react'

export interface TrailerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Balanced on one axle: the load shifts to the back and the trailer tips up, tongue in the air, hangs there, then
// seesaws over and slams nose down before it comes level.
const css = `
.la-trailer__body { transform-box: view-box; transform-origin: 8px 17px; }
.la-trailer:hover .la-trailer__rig, .la-trailer.la-on .la-trailer__rig { animation: la-trailer-roll 1.05s both; }
.la-trailer:hover .la-trailer__body, .la-trailer.la-on .la-trailer__body { animation: la-trailer-tip 1.05s both; }
@keyframes la-trailer-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 40% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57%, 67% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-trailer-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 40% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57%, 67% { transform: translateX(-.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-trailer .la-trailer__rig, .la-trailer .la-trailer__body { animation: none !important; } }
`

export function TrailerIcon({ size = 24, animate, className, ...props }: TrailerIconProps) {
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
      className={`la-trailer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-trailer__rig">
        <g className="la-trailer__body">
          <path d="M10 11.341V10" />
          <path d="M14 13v-3" />
          <path d="M18 17V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
          <path d="M22 15v1a1 1 0 0 1-1 1H10" />
          <path d="M6 11.341V10" />
        </g>
        <circle cx="8" cy="17" r="2" />
      </g>
    </svg>
  )
}

export default TrailerIcon
