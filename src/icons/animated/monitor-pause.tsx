import { type SVGProps, useId } from 'react'

export interface MonitorPauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paused: ink closes in from the frame until the screen is solid with two white bars on it, the bars are pushed up
// and down against each other once and come to rest level, and the screen opens up again from the middle
// (monitor-stop does the same).
const css = `
.la-monitor-pause .la-monitor-pause__hole { transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-pause .la-monitor-pause__fx-ink { opacity: 0; }
.la-monitor-pause:hover .la-monitor-pause__hole, .la-monitor-pause.la-on .la-monitor-pause__hole { animation: la-monitor-pause-hole 1.04s both; }
.la-monitor-pause:hover .la-monitor-pause__fx-ink, .la-monitor-pause.la-on .la-monitor-pause__fx-ink { animation: la-monitor-pause-ink 1.04s both; }
.la-monitor-pause:hover .la-monitor-pause__left, .la-monitor-pause.la-on .la-monitor-pause__left { animation: la-monitor-pause-left 1.04s both; }
.la-monitor-pause:hover .la-monitor-pause__right, .la-monitor-pause.la-on .la-monitor-pause__right { animation: la-monitor-pause-right 1.04s both; }
@keyframes la-monitor-pause-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  18.27% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.35% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.12%, 100% { transform: none; }
}
@keyframes la-monitor-pause-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.21%, 100% { opacity: 0; }
}
@keyframes la-monitor-pause-left {
  0% { transform: none; animation-timing-function: linear; }
  19.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.77% { transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.08%, 100% { transform: none; }
}
@keyframes la-monitor-pause-right {
  0% { transform: none; animation-timing-function: linear; }
  27.88% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.42% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-pause .la-monitor-pause__hole, .la-monitor-pause .la-monitor-pause__fx-ink, .la-monitor-pause .la-monitor-pause__left, .la-monitor-pause .la-monitor-pause__right { animation: none !important; } }
`

export function MonitorPauseIcon({ size = 24, animate, className, ...props }: MonitorPauseIconProps) {
  const id = `la-monitor-pause-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-monitor-pause${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-monitor-pause__left" d="M10 13V7" />
            <path className="la-monitor-pause__right" d="M14 13V7" />
            <path className="la-monitor-pause__hole" fill="#000" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-monitor-pause__hole" fill="#fff" stroke="#fff" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </mask>
      </defs>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-monitor-pause__left" d="M10 13V7" />
        <path className="la-monitor-pause__right" d="M14 13V7" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-monitor-pause__fx-ink" fill="currentColor" stroke="none" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      </g>
    </svg>
  )
}

export default MonitorPauseIcon
