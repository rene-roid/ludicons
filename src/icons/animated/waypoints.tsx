import { type SVGProps } from 'react'

export interface WaypointsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The route: ink runs from stop to stop in bold, filling each one as it arrives, until the whole way is marked; then
// it runs out behind in the same order.
const css = `
.la-waypoints .la-waypoints__fx-stop-1 { transform-box: view-box; transform-origin: 12px 4px; }
.la-waypoints .la-waypoints__fx-stop-2 { transform-box: view-box; transform-origin: 4px 12px; }
.la-waypoints .la-waypoints__fx-stop-3 { transform-box: view-box; transform-origin: 20px 12px; }
.la-waypoints .la-waypoints__fx-stop-4 { transform-box: view-box; transform-origin: 12px 20px; }
.la-waypoints .la-waypoints__fx-stop-1, .la-waypoints .la-waypoints__fx-stop-2, .la-waypoints .la-waypoints__fx-stop-3, .la-waypoints .la-waypoints__fx-stop-4, .la-waypoints .la-waypoints__fx-leg-1, .la-waypoints .la-waypoints__fx-leg-2, .la-waypoints .la-waypoints__fx-leg-3 { opacity: 0; }
.la-waypoints:hover .la-waypoints__fx-stop-1, .la-waypoints.la-on .la-waypoints__fx-stop-1 { animation: la-waypoints-fx-stop-1 1.05s both; }
.la-waypoints:hover .la-waypoints__fx-stop-2, .la-waypoints.la-on .la-waypoints__fx-stop-2 { animation: la-waypoints-fx-stop-2 1.05s both; }
.la-waypoints:hover .la-waypoints__fx-stop-3, .la-waypoints.la-on .la-waypoints__fx-stop-3 { animation: la-waypoints-fx-stop-3 1.05s both; }
.la-waypoints:hover .la-waypoints__fx-stop-4, .la-waypoints.la-on .la-waypoints__fx-stop-4 { animation: la-waypoints-fx-stop-4 1.05s both; }
.la-waypoints:hover .la-waypoints__fx-leg-1, .la-waypoints.la-on .la-waypoints__fx-leg-1 { animation: la-waypoints-fx-leg-1 1.05s both; }
.la-waypoints:hover .la-waypoints__fx-leg-2, .la-waypoints.la-on .la-waypoints__fx-leg-2 { animation: la-waypoints-fx-leg-2 1.05s both; }
.la-waypoints:hover .la-waypoints__fx-leg-3, .la-waypoints.la-on .la-waypoints__fx-leg-3 { animation: la-waypoints-fx-leg-3 1.05s both; }
@keyframes la-waypoints-fx-stop-1 {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.38%, 53.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.48%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-waypoints-fx-stop-2 {
  0%, 14.29% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.1%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-waypoints-fx-stop-3 {
  0%, 28.57% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-waypoints-fx-stop-4 {
  0%, 42.86% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.24%, 73.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-waypoints-fx-leg-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9%, 57.14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: steps(1, end); }
  74.38%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; }
}
@keyframes la-waypoints-fx-leg-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  20.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.19%, 63.81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81.9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; }
}
@keyframes la-waypoints-fx-leg-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  35.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50.48%, 70.48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: steps(1, end); }
  89.62%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; }
}
@media (prefers-reduced-motion: reduce) { .la-waypoints .la-waypoints__fx-stop-1, .la-waypoints .la-waypoints__fx-stop-2, .la-waypoints .la-waypoints__fx-stop-3, .la-waypoints .la-waypoints__fx-stop-4, .la-waypoints .la-waypoints__fx-leg-1, .la-waypoints .la-waypoints__fx-leg-2, .la-waypoints .la-waypoints__fx-leg-3 { animation: none !important; } }
`

export function WaypointsIcon({ size = 24, animate, className, ...props }: WaypointsIconProps) {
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
      <path d="m10.586 5.414-5.172 5.172" />
      <path d="m18.586 13.414-5.172 5.172" />
      <path d="M6 12h12" />
      <circle cx="12" cy="20" r="2" />
      <circle cx="12" cy="4" r="2" />
      <circle cx="20" cy="12" r="2" />
      <circle cx="4" cy="12" r="2" />
      <path className="la-waypoints__fx-leg-1" pathLength={1} strokeWidth={3.6} d="m10.586 5.414-5.172 5.172" />
      <path className="la-waypoints__fx-leg-2" pathLength={1} strokeWidth={3.6} d="M6 12h12" />
      <path className="la-waypoints__fx-leg-3" pathLength={1} strokeWidth={3.6} d="m18.586 13.414-5.172 5.172" />
      <circle className="la-waypoints__fx-stop-1" cx="12" cy="4" r="3" fill="currentColor" stroke="none" />
      <circle className="la-waypoints__fx-stop-2" cx="4" cy="12" r="3" fill="currentColor" stroke="none" />
      <circle className="la-waypoints__fx-stop-3" cx="20" cy="12" r="3" fill="currentColor" stroke="none" />
      <circle className="la-waypoints__fx-stop-4" cx="12" cy="20" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default WaypointsIcon
