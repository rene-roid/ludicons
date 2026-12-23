import type { SVGProps } from 'react'

export interface PlaneLandingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Touchdown: the plane sinks to the runway, flares level and touches with a puff of tyre smoke, rolls out along
// the runway and off; the next one glides in from the top left onto the same approach.
const css = `
.la-plane-landing { overflow: visible; }
.la-plane-landing__fly { transform-box: view-box; transform-origin: 9px 11px; }
.la-plane-landing__fx-smoke { opacity: 0; }
.la-plane-landing:hover .la-plane-landing__fly, .la-plane-landing.la-on .la-plane-landing__fly { animation: la-plane-landing-fly 1.25s both; }
.la-plane-landing:hover .la-plane-landing__fx-smoke, .la-plane-landing.la-on .la-plane-landing__fx-smoke { animation: la-plane-landing-smoke 1.25s both; }
@keyframes la-plane-landing-fly {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  22% { transform: translate(2.5px, 4.6px) rotate(-26deg); opacity: 1; animation-timing-function: linear; }
  40% { transform: translate(12px, 4.6px) rotate(-26deg); opacity: 1; animation-timing-function: linear; }
  50% { transform: translate(22px, 4.6px) rotate(-26deg); opacity: 0; animation-timing-function: steps(1, end); }
  56% { transform: translate(-22px, -12px); opacity: 0; animation-timing-function: linear; }
  66% { transform: translate(-12px, -6.5px); opacity: 1; animation-timing-function: cubic-bezier(.2, .55, .4, 1); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-plane-landing-smoke {
  0%, 27% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  27.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .8; animation-timing-function: ease-out; }
  38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; }
  54.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.85; }
}
@media (prefers-reduced-motion: reduce) { .la-plane-landing .la-plane-landing__fly, .la-plane-landing .la-plane-landing__fx-smoke { animation: none !important; } }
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
      <path d="M2 22h20" />
      <path className="la-plane-landing__fly" d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38" />
      {/* tyre smoke left where the wheels touched */}
      <path className="la-plane-landing__fx-smoke" pathLength={1} d="M8 18.2H4.2a2.3 2.3 0 1 1 2-3.4" />
    </svg>
  )
}

export default PlaneLandingIcon
