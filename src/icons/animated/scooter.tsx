import { type SVGProps } from 'react'

export interface ScooterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off down the road: the front wheel comes up a little as it pulls away, the road runs past under it and the wind streams off
// the handlebar, and it settles level again as it slows.
const css = `
.la-scooter .la-scooter__ride { transform-box: view-box; transform-origin: 4.5px 20px; }
.la-scooter .la-scooter__fx-road-1, .la-scooter .la-scooter__fx-road-2, .la-scooter .la-scooter__fx-road-3, .la-scooter .la-scooter__fx-wind-1, .la-scooter .la-scooter__fx-wind-2 { opacity: 0; }
.la-scooter:hover .la-scooter__ride, .la-scooter.la-on .la-scooter__ride { animation: la-scooter-ride 1s both; }
.la-scooter:hover .la-scooter__fx-road-1, .la-scooter.la-on .la-scooter__fx-road-1 { animation: la-scooter-road-1 1s both; }
.la-scooter:hover .la-scooter__fx-road-2, .la-scooter.la-on .la-scooter__fx-road-2 { animation: la-scooter-road-2 1s both; }
.la-scooter:hover .la-scooter__fx-road-3, .la-scooter.la-on .la-scooter__fx-road-3 { animation: la-scooter-road-3 1s both; }
.la-scooter:hover .la-scooter__fx-wind-1, .la-scooter.la-on .la-scooter__fx-wind-1 { animation: la-scooter-wind-1 1s both; }
.la-scooter:hover .la-scooter__fx-wind-2, .la-scooter.la-on .la-scooter__fx-wind-2 { animation: la-scooter-wind-2 1s both; }
@keyframes la-scooter-ride {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 46% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-scooter-road-1 {
  0% { opacity: 0; stroke-dasharray: 0.2 3; stroke-dashoffset: 0.2; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 0.2 3; stroke-dashoffset: 0.19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  45% { opacity: 1; stroke-dasharray: 0.2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  45.1%, 100% { opacity: 0; stroke-dasharray: 0.2 3; stroke-dashoffset: -.99; }
}
@keyframes la-scooter-road-2 {
  0% { opacity: 0; stroke-dasharray: 0.2 3; stroke-dashoffset: 0.2; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: 0.2 3; stroke-dashoffset: 0.19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  64% { opacity: 1; stroke-dasharray: 0.2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; stroke-dasharray: 0.2 3; stroke-dashoffset: -.99; }
}
@keyframes la-scooter-road-3 {
  0% { opacity: 0; stroke-dasharray: 0.2 3; stroke-dashoffset: 0.2; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 0.2 3; stroke-dashoffset: 0.19; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  86% { opacity: 1; stroke-dasharray: 0.2 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; stroke-dasharray: 0.2 3; stroke-dashoffset: -.99; }
}
@keyframes la-scooter-wind-1 {
  0% { opacity: 0; stroke-dasharray: 0.45 3; stroke-dashoffset: 0.45; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: 0.45 3; stroke-dashoffset: 0.44; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  52% { opacity: 1; stroke-dasharray: 0.45 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  52.1%, 100% { opacity: 0; stroke-dasharray: 0.45 3; stroke-dashoffset: -.99; }
}
@keyframes la-scooter-wind-2 {
  0% { opacity: 0; stroke-dasharray: 0.45 3; stroke-dashoffset: 0.45; animation-timing-function: steps(1, end); }
  34% { opacity: 1; stroke-dasharray: 0.45 3; stroke-dashoffset: 0.44; animation-timing-function: cubic-bezier(.35, .1, .55, 1); }
  76% { opacity: 1; stroke-dasharray: 0.45 3; stroke-dashoffset: -.99; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; stroke-dasharray: 0.45 3; stroke-dashoffset: -.99; }
}
@media (prefers-reduced-motion: reduce) { .la-scooter .la-scooter__ride, .la-scooter .la-scooter__fx-road-1, .la-scooter .la-scooter__fx-road-2, .la-scooter .la-scooter__fx-road-3, .la-scooter .la-scooter__fx-wind-1, .la-scooter .la-scooter__fx-wind-2 { animation: none !important; } }
`

export function ScooterIcon({ size = 24, animate, className, ...props }: ScooterIconProps) {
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
      className={`la-scooter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-scooter__ride">
        <path d="M21 4h-3.5l2 11.05" />
        <path d="M6.95 17h5.142c.523 0 .95-.406 1.063-.916a6.5 6.5 0 0 1 5.345-5.009" />
        <circle cx="19.5" cy="17.5" r="2.5" />
        <circle cx="4.5" cy="17.5" r="2.5" />
      </g>
      <path className="la-scooter__fx-road-1" pathLength={1} d="M22 23H2" />
      <path className="la-scooter__fx-road-2" pathLength={1} d="M22 23H2" />
      <path className="la-scooter__fx-road-3" pathLength={1} d="M22 23H2" />
      <path className="la-scooter__fx-wind-1" pathLength={1} d="M12.5 5H2" />
      <path className="la-scooter__fx-wind-2" pathLength={1} d="M11 9.5H4" />
    </svg>
  )
}

export default ScooterIcon
