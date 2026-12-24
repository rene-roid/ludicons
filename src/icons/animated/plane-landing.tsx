import type { SVGProps } from 'react'

export interface PlaneLandingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Touchdown: the runway rushes up under the plane as it sinks and levels out, the ground slows down as it rolls to a stop, and it goes back
// up onto the approach.
const css = `
.la-plane-landing .la-plane-landing__fly { transform-box: view-box; transform-origin: 9px 11px; }
.la-plane-landing:hover .la-plane-landing__fly, .la-plane-landing.la-on .la-plane-landing__fly { animation: la-plane-landing-fly 1.1s both; }
.la-plane-landing:hover .la-plane-landing__runway, .la-plane-landing.la-on .la-plane-landing__runway { animation: la-plane-landing-runway 1.1s both; }
@keyframes la-plane-landing-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  35.45%, 54.55% { transform: translate(.8px, 4.6px) rotate(-26deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-plane-landing-runway {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.09% { stroke-dasharray: .5 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  14.55% { stroke-dasharray: .25 .25; stroke-dashoffset: .4; animation-timing-function: linear; }
  35.45% { stroke-dasharray: .25 .25; stroke-dashoffset: 1.5; animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  60% { stroke-dasharray: .5 0; stroke-dashoffset: 2; animation-timing-function: steps(1, end); }
  60.09%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-plane-landing .la-plane-landing__fly, .la-plane-landing .la-plane-landing__runway { animation: none !important; } }
`

export function PlaneLandingIcon({ size = 24, animate, className, ...props }: PlaneLandingIconProps) {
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
      className={`la-plane-landing${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-plane-landing__runway" pathLength={1} d="M2 22h20" />
      <path className="la-plane-landing__fly" d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38" />
    </svg>
  )
}

export default PlaneLandingIcon
