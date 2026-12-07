import type { SVGProps } from 'react'

export interface BrainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Eureka: the brain ponders, tilting slowly over to one side and then the other on its base, then snaps upright as
// the idea strikes and two bold rays of inspiration flash out of its top corners and fly off.
const css = `
.la-brain__tilt { transform-box: view-box; transform-origin: 12px 22px; }
.la-brain__fx-ray { opacity: 0; }
.la-brain:hover .la-brain__tilt, .la-brain.la-on .la-brain__tilt { animation: la-brain-ponder 1.1s both; }
.la-brain:hover .la-brain__fx-ray, .la-brain.la-on .la-brain__fx-ray { animation: la-brain-ray 1.1s both; }
@keyframes la-brain-ponder {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  42% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.55, 0, .2, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-brain-ray {
  0%, 49.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  50% { opacity: 1; }
  57%, 62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  74.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-brain .la-brain__tilt, .la-brain .la-brain__fx-ray { animation: none !important; } }
`

export function BrainIcon({ size = 24, animate, className, ...props }: BrainIconProps) {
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
      className={`la-brain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brain__tilt">
        <path d="M12 18V5" />
        <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
        <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
        <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
        <path d="M18 18a4 4 0 0 0 2-7.465" />
        <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
        <path d="M6 18a4 4 0 0 1-2-7.465" />
        <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      </g>
      {/* the rays of inspiration, flying out of the top corners */}
      <path className="la-brain__fx-ray" pathLength={1} d="M3.9 3.9 1.6 1.6" />
      <path className="la-brain__fx-ray" pathLength={1} d="m20.1 3.9 2.3-2.3" />
    </svg>
  )
}

export default BrainIcon
