import type { SVGProps } from 'react'

export interface PlaneTakeoffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cleared for takeoff: the plane settles level on the runway, the ground starts to rush past under it, and it lifts its nose and climbs back
// to where it was.
const css = `
.la-plane-takeoff .la-plane-takeoff__fly { transform-box: view-box; transform-origin: 8px 14px; }
.la-plane-takeoff:hover .la-plane-takeoff__fly, .la-plane-takeoff.la-on .la-plane-takeoff__fly { animation: la-plane-takeoff-fly 1.05s both; }
.la-plane-takeoff:hover .la-plane-takeoff__runway, .la-plane-takeoff.la-on .la-plane-takeoff__runway { animation: la-plane-takeoff-runway 1.05s both; }
@keyframes la-plane-takeoff-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71%, 40.95% { transform: translate(-.4px, 3.6px) rotate(26deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-plane-takeoff-runway {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  19.05% { stroke-dasharray: .5 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  38.1% { stroke-dasharray: .25 .25; stroke-dashoffset: .45; animation-timing-function: linear; }
  60.95% { stroke-dasharray: .25 .25; stroke-dashoffset: 1.55; animation-timing-function: cubic-bezier(.2, .3, .4, 1); }
  91.43% { stroke-dasharray: .5 0; stroke-dashoffset: 2; animation-timing-function: steps(1, end); }
  91.52%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-plane-takeoff .la-plane-takeoff__fly, .la-plane-takeoff .la-plane-takeoff__runway { animation: none !important; } }
`

export function PlaneTakeoffIcon({ size = 24, animate, className, ...props }: PlaneTakeoffIconProps) {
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
      className={`la-plane-takeoff${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-plane-takeoff__runway" pathLength={1} d="M2 22h20" />
      <path className="la-plane-takeoff__fly" d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.4 2.4 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" />
    </svg>
  )
}

export default PlaneTakeoffIcon
