import { type SVGProps, useId } from 'react'

export interface WaypointsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turn-by-turn: the route breaks up into dots and the navigation arrow sets off from the first waypoint, drives it
// leg by leg and swings round at every point; each waypoint turns solid as it is passed and the line is drawn behind
// the arrow, until it arrives at the last one.
const css = `
.la-waypoints .la-waypoints__fx-nav { opacity: 0; }
.la-waypoints .la-waypoints__fx-nav-arrow, .la-waypoints .la-waypoints__fx-nav-hole { transform-box: view-box; transform-origin: 0 0; }
.la-waypoints .la-waypoints__fx-dots { opacity: 0; }
.la-waypoints .la-waypoints__fx-pass-1 { opacity: 0; }
.la-waypoints .la-waypoints__fx-pass-2 { opacity: 0; }
.la-waypoints .la-waypoints__fx-pass-3 { opacity: 0; }
.la-waypoints .la-waypoints__fx-pass-4 { opacity: 0; }
.la-waypoints:hover .la-waypoints__fx-nav-arrow, .la-waypoints.la-on .la-waypoints__fx-nav-arrow { animation: la-waypoints-drive 1.15s both; }
.la-waypoints:hover .la-waypoints__fx-nav-hole, .la-waypoints.la-on .la-waypoints__fx-nav-hole { animation: la-waypoints-drive 1.15s both; }
.la-waypoints:hover .la-waypoints__fx-nav, .la-waypoints.la-on .la-waypoints__fx-nav { animation: la-waypoints-nav-show 1.15s both; }
.la-waypoints:hover .la-waypoints__leg-1, .la-waypoints.la-on .la-waypoints__leg-1 { animation: la-waypoints-leg-1 1.15s both; }
.la-waypoints:hover .la-waypoints__leg-2, .la-waypoints.la-on .la-waypoints__leg-2 { animation: la-waypoints-leg-2 1.15s both; }
.la-waypoints:hover .la-waypoints__leg-3, .la-waypoints.la-on .la-waypoints__leg-3 { animation: la-waypoints-leg-3 1.15s both; }
.la-waypoints:hover .la-waypoints__fx-dots, .la-waypoints.la-on .la-waypoints__fx-dots { animation: la-waypoints-dots-show 1.15s both; }
.la-waypoints:hover .la-waypoints__fx-pass-1, .la-waypoints.la-on .la-waypoints__fx-pass-1 { animation: la-waypoints-pass-1 1.15s both; }
.la-waypoints:hover .la-waypoints__fx-pass-2, .la-waypoints.la-on .la-waypoints__fx-pass-2 { animation: la-waypoints-pass-2 1.15s both; }
.la-waypoints:hover .la-waypoints__fx-pass-3, .la-waypoints.la-on .la-waypoints__fx-pass-3 { animation: la-waypoints-pass-3 1.15s both; }
.la-waypoints:hover .la-waypoints__fx-pass-4, .la-waypoints.la-on .la-waypoints__fx-pass-4 { animation: la-waypoints-pass-4 1.15s both; }
@keyframes la-waypoints-drive {
  0% { transform: translate(12px, 4px) rotate(135deg) scale(0.4); animation-timing-function: linear; }
  3.48% { transform: translate(12px, 4px) rotate(135deg) scale(0.4); animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  21.74% { transform: translate(4.5px, 12px) rotate(135deg) scale(0.88); animation-timing-function: linear; }
  26.96% { transform: translate(4.5px, 12px) rotate(0deg) scale(0.88); animation-timing-function: linear; }
  37.83% { transform: translate(12px, 12px) rotate(0deg) scale(1.1); animation-timing-function: linear; }
  48.7% { transform: translate(19.5px, 12px) rotate(0deg) scale(0.88); animation-timing-function: linear; }
  53.91% { transform: translate(19.5px, 12px) rotate(135deg) scale(0.88); animation-timing-function: cubic-bezier(.2, .3, .5, 1); }
  73.91%, 100% { transform: translate(12px, 20px) rotate(135deg) scale(0.4); }
}
@keyframes la-waypoints-nav-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; animation-timing-function: steps(1, end); }
  73.91%, 100% { opacity: 0; }
}
@keyframes la-waypoints-leg-1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; opacity: 0; animation-timing-function: steps(1, end); }
  7.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  20.43%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-waypoints-leg-2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; opacity: 0; animation-timing-function: steps(1, end); }
  28.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; opacity: 1; animation-timing-function: linear; }
  47.39%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-waypoints-leg-3 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; opacity: 0; animation-timing-function: steps(1, end); }
  55.22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; opacity: 1; animation-timing-function: cubic-bezier(.2, .3, .5, 1); }
  69.57%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-waypoints-dots-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; animation-timing-function: steps(1, end); }
  70.43%, 100% { opacity: 0; }
}
@keyframes la-waypoints-pass-1 {
  0% { opacity: 0; stroke-width: 6px; animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  5.22% { opacity: 1; stroke-width: 7.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.91% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  78.26% { opacity: 1; stroke-width: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.83% { opacity: 1; stroke-width: 0.6px; animation-timing-function: steps(1, end); }
  87.91%, 100% { opacity: 0; stroke-width: 0.6px; }
}
@keyframes la-waypoints-pass-2 {
  0% { opacity: 0; stroke-width: 6px; animation-timing-function: steps(1, end); }
  24.78% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  26.52% { opacity: 1; stroke-width: 7.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.22% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  81.74% { opacity: 1; stroke-width: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.3% { opacity: 1; stroke-width: 0.6px; animation-timing-function: steps(1, end); }
  91.39%, 100% { opacity: 0; stroke-width: 0.6px; }
}
@keyframes la-waypoints-pass-3 {
  0% { opacity: 0; stroke-width: 6px; animation-timing-function: steps(1, end); }
  51.3% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  53.04% { opacity: 1; stroke-width: 7.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.74% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  85.22% { opacity: 1; stroke-width: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78% { opacity: 1; stroke-width: 0.6px; animation-timing-function: steps(1, end); }
  94.87%, 100% { opacity: 0; stroke-width: 0.6px; }
}
@keyframes la-waypoints-pass-4 {
  0% { opacity: 0; stroke-width: 6px; animation-timing-function: steps(1, end); }
  73.91% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  75.65% { opacity: 1; stroke-width: 7.4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.35% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  88.7% { opacity: 1; stroke-width: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.26% { opacity: 1; stroke-width: 0.6px; animation-timing-function: steps(1, end); }
  98.35%, 100% { opacity: 0; stroke-width: 0.6px; }
}
@media (prefers-reduced-motion: reduce) { .la-waypoints .la-waypoints__fx-nav-arrow, .la-waypoints .la-waypoints__fx-nav-hole, .la-waypoints .la-waypoints__fx-nav, .la-waypoints .la-waypoints__leg-1, .la-waypoints .la-waypoints__leg-2, .la-waypoints .la-waypoints__leg-3, .la-waypoints .la-waypoints__fx-dots, .la-waypoints .la-waypoints__fx-pass-1, .la-waypoints .la-waypoints__fx-pass-2, .la-waypoints .la-waypoints__fx-pass-3, .la-waypoints .la-waypoints__fx-pass-4 { animation: none !important; } }
`

export function WaypointsIcon({ size = 24, animate, className, ...props }: WaypointsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-waypoints${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-waypoints-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-waypoints__fx-nav">
            <path className="la-waypoints__fx-nav-hole" fill="#000" stroke="#000" strokeWidth={3.4} d="M4.6 0-3.4 3.9C-3.9 4.1-4.3 3.7-4.1 3.2L-2.6 0-4.1-3.2C-4.3-3.7-3.9-4.1-3.4-3.9z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-waypoints-clear-${uid})`}>
        <path className="la-waypoints__leg-1" pathLength={1} d="m10.586 5.414-5.172 5.172" />
        <path className="la-waypoints__leg-3" pathLength={1} d="m18.586 13.414-5.172 5.172" />
        <path className="la-waypoints__leg-2" pathLength={1} d="M6 12h12" />
        <path className="la-waypoints__fx-dots" strokeDasharray=".01 3" d="M9.65 6.35 6 10M9.1 12h7M17.65 14.35 14 18" />
        <circle cx="12" cy="20" r="2" />
        <circle cx="12" cy="4" r="2" />
        <circle cx="20" cy="12" r="2" />
        <circle cx="4" cy="12" r="2" />
        <path className="la-waypoints__fx-pass-1" d="M12 4h.01" />
        <path className="la-waypoints__fx-pass-2" d="M4 12h.01" />
        <path className="la-waypoints__fx-pass-3" d="M20 12h.01" />
        <path className="la-waypoints__fx-pass-4" d="M12 20h.01" />
      </g>
      <g className="la-waypoints__fx-nav">
        <path className="la-waypoints__fx-nav-arrow" fill="currentColor" strokeWidth={.6} d="M4.6 0-3.4 3.9C-3.9 4.1-4.3 3.7-4.1 3.2L-2.6 0-4.1-3.2C-4.3-3.7-3.9-4.1-3.4-3.9z" />
      </g>
    </svg>
  )
}

export default WaypointsIcon
