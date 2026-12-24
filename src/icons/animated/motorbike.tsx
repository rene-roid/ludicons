import { type SVGProps } from 'react'

export interface MotorbikeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full throttle: the motorbike rears up on its back wheel, the dashes of the road run past under it, and it comes
// down level again as it slows.
const css = `
.la-motorbike .la-motorbike__ride { transform-box: view-box; transform-origin: 5px 20px; }
.la-motorbike .la-motorbike__fx-road-1, .la-motorbike .la-motorbike__fx-road-2, .la-motorbike .la-motorbike__fx-road-3 { opacity: 0; }
.la-motorbike:hover .la-motorbike__ride, .la-motorbike.la-on .la-motorbike__ride { animation: la-motorbike-ride 1.04s both; }
.la-motorbike:hover .la-motorbike__fx-road-1, .la-motorbike.la-on .la-motorbike__fx-road-1 { animation: la-motorbike-road-1 1.04s both; }
.la-motorbike:hover .la-motorbike__fx-road-2, .la-motorbike.la-on .la-motorbike__fx-road-2 { animation: la-motorbike-road-2 1.04s both; }
.la-motorbike:hover .la-motorbike__fx-road-3, .la-motorbike.la-on .la-motorbike__fx-road-3 { animation: la-motorbike-road-3 1.04s both; }
@keyframes la-motorbike-ride {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.92% { transform: rotate(-9deg); animation-timing-function: linear; }
  46.15% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96.15%, 100% { transform: none; }
}
@keyframes la-motorbike-road-1 {
  0% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: .2; animation-timing-function: steps(1, end); }
  5.77% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: .19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  46.15% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  46.25%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.99; }
}
@keyframes la-motorbike-road-2 {
  0% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: .2; animation-timing-function: steps(1, end); }
  23.08% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: .19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  65.38% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  65.48%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.99; }
}
@keyframes la-motorbike-road-3 {
  0% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: .2; animation-timing-function: steps(1, end); }
  41.35% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: .19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  86.54% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  86.63%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.99; }
}
@media (prefers-reduced-motion: reduce) { .la-motorbike .la-motorbike__ride, .la-motorbike .la-motorbike__fx-road-1, .la-motorbike .la-motorbike__fx-road-2, .la-motorbike .la-motorbike__fx-road-3 { animation: none !important; } }
`

export function MotorbikeIcon({ size = 24, animate, className, ...props }: MotorbikeIconProps) {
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
      className={`la-motorbike${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-motorbike__ride">
        <path d="m18 14-1-3" />
        <path d="m3 9 6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 1.99 1.81" />
        <path d="M8 17h3a1 1 0 0 0 1-1 6 6 0 0 1 6-6 1 1 0 0 0 1-1v-.75A5 5 0 0 0 17 5" />
        <circle cx="19" cy="17" r="3" />
        <circle cx="5" cy="17" r="3" />
      </g>
      <path className="la-motorbike__fx-road-1" pathLength={1} d="M22 23H2" />
      <path className="la-motorbike__fx-road-2" pathLength={1} d="M22 23H2" />
      <path className="la-motorbike__fx-road-3" pathLength={1} d="M22 23H2" />
    </svg>
  )
}

export default MotorbikeIcon
