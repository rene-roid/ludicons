import { type SVGProps, useId } from 'react'

export interface LayoutGridIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opening an app: one of the four tiles is tapped, goes solid and grows until it fills the whole screen, starts
// playing, and is closed again, shrinking back into its place on the grid.
const css = `
.la-layout-grid .la-layout-grid__fx-app { opacity: 0; }
.la-layout-grid .la-layout-grid__tap { transform-box: view-box; transform-origin: 6.5px 6.5px; }
.la-layout-grid .la-layout-grid__fx-play { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-layout-grid:hover .la-layout-grid__fx-app, .la-layout-grid.la-on .la-layout-grid__fx-app { animation: la-layout-grid-open 1.25s both; }
.la-layout-grid:hover .la-layout-grid__tap, .la-layout-grid.la-on .la-layout-grid__tap { animation: la-layout-grid-tap 1.25s both; }
.la-layout-grid:hover .la-layout-grid__fx-play, .la-layout-grid.la-on .la-layout-grid__fx-play { animation: la-layout-grid-play 1.25s both; }
.la-layout-grid:hover .la-layout-grid__others, .la-layout-grid.la-on .la-layout-grid__others { animation: la-layout-grid-covered 1.25s both; }
@keyframes la-layout-grid-open {
  0% { opacity: 0; d: path("M3.5 3.5H9.5V9.5H3.5Z"); animation-timing-function: steps(1, end); }
  12% { opacity: 1; d: path("M3.5 3.5H9.5V9.5H3.5Z"); animation-timing-function: linear; }
  19.2% { opacity: 1; d: path("M3.5 3.5H9.5V9.5H3.5Z"); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38.4% { opacity: 1; d: path("M3.5 3.5H20.5V20.5H3.5Z"); animation-timing-function: linear; }
  68% { opacity: 1; d: path("M3.5 3.5H20.5V20.5H3.5Z"); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86.4% { opacity: 1; d: path("M3.5 3.5H9.5V9.5H3.5Z"); animation-timing-function: steps(1, end); }
  93.6%, 100% { opacity: 0; d: path("M3.5 3.5H9.5V9.5H3.5Z"); }
}
@keyframes la-layout-grid-tap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.2% { transform: scale(0.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8%, 100% { transform: none; }
}
@keyframes la-layout-grid-play {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  38.4% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8% { opacity: 1; transform: none; animation-timing-function: linear; }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.4% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  70.48%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-layout-grid-covered {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  33.6% { opacity: 0; animation-timing-function: steps(1, end); }
  72.8%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-grid .la-layout-grid__fx-app, .la-layout-grid .la-layout-grid__tap, .la-layout-grid .la-layout-grid__fx-play, .la-layout-grid .la-layout-grid__others { animation: none !important; } }
`

export function LayoutGridIcon({ size = 24, animate, className, ...props }: LayoutGridIconProps) {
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
      className={`la-layout-grid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-layout-grid-screen-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-layout-grid__fx-play" fill="#000" stroke="#000" d="M9.6 7.8v8.4l6.8-4.2z" />
        </mask>
      </defs>
      <g className="la-layout-grid__tap">
        <rect className="la-layout-grid__others" width="7" height="7" x="3" y="3" rx="1" />
      </g>
      <g className="la-layout-grid__others">
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </g>
      <g mask={`url(#la-layout-grid-screen-${uid})`}>
        <g className="la-layout-grid__tap">
          <path className="la-layout-grid__fx-app" fill="currentColor" strokeWidth={3} d="M3.5 3.5H9.5V9.5H3.5Z" />
        </g>
      </g>
    </svg>
  )
}

export default LayoutGridIcon
