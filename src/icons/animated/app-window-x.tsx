import type { SVGProps } from 'react'

export interface AppWindowXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Closed: the X is pressed, and the window comes undone from both sides of it, its outline running back round to
// the far corner until only the X is left; then it opens again the way it went.
const css = `
.la-app-window-x:hover .la-app-window-x__x, .la-app-window-x.la-on .la-app-window-x__x { animation: la-app-window-x-x 0.95s both; }
.la-app-window-x:hover .la-app-window-x__frame, .la-app-window-x.la-on .la-app-window-x__frame { animation: la-app-window-x-frame 0.95s both; }
.la-app-window-x:hover .la-app-window-x__bar, .la-app-window-x.la-on .la-app-window-x__bar { animation: la-app-window-x-bar 0.95s both; }
.la-app-window-x:hover .la-app-window-x__tick-1, .la-app-window-x.la-on .la-app-window-x__tick-1 { animation: la-app-window-x-tick-1 0.95s steps(1, end) both; }
.la-app-window-x:hover .la-app-window-x__tick-2, .la-app-window-x.la-on .la-app-window-x__tick-2 { animation: la-app-window-x-tick-2 0.95s steps(1, end) both; }
@keyframes la-app-window-x-x {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  11% { stroke-width: 3.3px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24.2%, 100% { stroke-width: 2px; }
}
@keyframes la-app-window-x-frame {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  39.6% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.44; animation-timing-function: steps(1, end); }
  39.71% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: -.44; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: -.44; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  92.4%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-app-window-x-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  11% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  35% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: steps(1, end); }
  35.1% { opacity: 0; stroke-dasharray: .02 3; animation-timing-function: steps(1, end); }
  58% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  84%, 100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@keyframes la-app-window-x-tick-1 {
  0% { opacity: 1; }
  27% { opacity: 0; }
  72%, 100% { opacity: 1; }
}
@keyframes la-app-window-x-tick-2 {
  0% { opacity: 1; }
  20% { opacity: 0; }
  80%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-x .la-app-window-x__bar, .la-app-window-x .la-app-window-x__x, .la-app-window-x .la-app-window-x__frame, .la-app-window-x .la-app-window-x__tick-1, .la-app-window-x .la-app-window-x__tick-2 { animation: none !important; } }
`

export function AppWindowXIcon({ size = 24, animate, className, ...props }: AppWindowXIconProps) {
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
      className={`la-app-window-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-app-window-x__frame" pathLength={1} d="M12.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.5" />
      <path className="la-app-window-x__bar" pathLength={1} d="M2 8h20" />
      <path className="la-app-window-x__tick-1" d="M14 4v4" />
      <path className="la-app-window-x__tick-2" d="M18 4v4" />
      <g className="la-app-window-x__x">
        <path d="m16.5 14.5 5 5" />
        <path d="m21.5 14.5-5 5" />
      </g>
    </svg>
  )
}

export default AppWindowXIcon
