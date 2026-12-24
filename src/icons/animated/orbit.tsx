import { type SVGProps } from 'react'

export interface OrbitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Once round: the two bodies travel half way round the middle with their trails behind them, gather speed, slow
// down and come to rest each in the place of the other.
const css = `
.la-orbit .la-orbit__ring, .la-orbit .la-orbit__path { transform-box: view-box; transform-origin: 12px 12px; }
.la-orbit:hover .la-orbit__path, .la-orbit.la-on .la-orbit__path { animation: la-orbit-path 1s both; }
.la-orbit:hover .la-orbit__ring, .la-orbit.la-on .la-orbit__ring { animation: la-orbit-ring 1s both; }
@keyframes la-orbit-path {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 56% { transform: scale(.92); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-orbit-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  97% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-orbit .la-orbit__path, .la-orbit .la-orbit__ring { animation: none !important; } }
`

export function OrbitIcon({ size = 24, animate, className, ...props }: OrbitIconProps) {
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
      className={`la-orbit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-orbit__path">
        <g className="la-orbit__ring">
          <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
          <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
        </g>
      </g>
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export default OrbitIcon
