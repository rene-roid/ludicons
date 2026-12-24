import { useId, type SVGProps } from 'react'

export interface MonitorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: a line of light shoots across the middle of the screen and opens up until it is lit from edge to
// edge, a gleam runs over the glass, and the picture closes to a line and goes out.
const css = `
.la-monitor .la-monitor__fx-lit { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor .la-monitor__fx-gleam { opacity: 0; }
.la-monitor:hover .la-monitor__fx-lit, .la-monitor.la-on .la-monitor__fx-lit { animation: la-monitor-lit .95s both; }
.la-monitor:hover .la-monitor__fx-gleam, .la-monitor.la-on .la-monitor__fx-gleam { animation: la-monitor-gleam .95s both; }
@keyframes la-monitor-lit {
  0% { opacity: 0; transform: scale(.1, .12); animation-timing-function: steps(1, end); }
  1.05% { opacity: 1; transform: scale(.1, .12); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  13.68% { opacity: 1; transform: scale(1, .12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.42%, 71.58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  84.21% { opacity: 1; transform: scale(1, .12); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  95.79% { opacity: 1; transform: scale(.08, .12); animation-timing-function: steps(1, end); }
  95.89%, 100% { opacity: 0; transform: scale(.08, .12); }
}
@keyframes la-monitor-gleam {
  0% { opacity: 1; transform: translateX(-19px); animation-timing-function: linear; }
  30.53% { opacity: 1; transform: translateX(-19px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  69.47%, 100% { opacity: 1; transform: translateX(19px); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor .la-monitor__fx-lit, .la-monitor .la-monitor__fx-gleam { animation: none !important; } }
`

export function MonitorIcon({ size = 24, animate, className, ...props }: MonitorIconProps) {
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
      className={`la-monitor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-monitor-glass-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-monitor__fx-gleam" stroke="#000" strokeLinecap="butt" strokeWidth={3} d="m8.5 17 7-14" />
        </mask>
      </defs>
      <g mask={`url(#la-monitor-glass-${uid})`}>
        <path className="la-monitor__fx-lit" fill="currentColor" stroke="none" d="M2 4h20v12H2z" />
      </g>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  )
}

export default MonitorIcon
