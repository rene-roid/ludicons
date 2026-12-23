import type { SVGProps } from 'react'

export interface TorusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set rolling round like a dropped ring: it winds back, then the tilt runs once all the way round its rim, the hole
// swinging out towards the edge as it goes, and it comes to rest where it started.
const css = `
.la-torus .la-torus__ring { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-torus:hover .la-torus__ring, .la-torus.la-on .la-torus__ring { animation: la-torus-round 1.1s both; }
.la-torus:hover .la-torus__hole, .la-torus.la-on .la-torus__hole { animation: la-torus-tilt 1.1s both; }
@keyframes la-torus-round {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  94%, 99.9% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-torus-tilt {
  0%, 14% { transform: none; animation-timing-function: ease-in-out; }
  38%, 58% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-torus .la-torus__ring, .la-torus .la-torus__hole { animation: none !important; } }
`

export function TorusIcon({ size = 24, animate, className, ...props }: TorusIconProps) {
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
      className={`la-torus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-torus__ring">
        <ellipse className="la-torus__hole" cx="12" cy="11" rx="3" ry="2" />
        <ellipse cx="12" cy="12.5" rx="10" ry="8.5" />
      </g>
    </svg>
  )
}

export default TorusIcon
