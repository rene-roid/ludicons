import { type SVGProps, useId } from 'react'

export interface MonitorStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stopped: ink closes in from the frame until the screen is solid with a white stop square in it, the square is
// pressed in and comes back, and the screen opens up again from the middle (circle-stop does the same).
const css = `
.la-monitor-stop .la-monitor-stop__hole, .la-monitor-stop .la-monitor-stop__stop { transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-stop .la-monitor-stop__fx-ink { opacity: 0; }
.la-monitor-stop:hover .la-monitor-stop__hole, .la-monitor-stop.la-on .la-monitor-stop__hole { animation: la-monitor-stop-hole 1.04s both; }
.la-monitor-stop:hover .la-monitor-stop__fx-ink, .la-monitor-stop.la-on .la-monitor-stop__fx-ink { animation: la-monitor-stop-ink 1.04s both; }
.la-monitor-stop:hover .la-monitor-stop__stop, .la-monitor-stop.la-on .la-monitor-stop__stop { animation: la-monitor-stop-stop 1.04s both; }
@keyframes la-monitor-stop-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  18.27% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.35% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.12%, 100% { transform: none; }
}
@keyframes la-monitor-stop-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.21%, 100% { opacity: 0; }
}
@keyframes la-monitor-stop-stop {
  0% { transform: none; animation-timing-function: linear; }
  23.08% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.54% { transform: scale(.5); animation-timing-function: linear; }
  39.42% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  56.73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-stop .la-monitor-stop__hole, .la-monitor-stop .la-monitor-stop__fx-ink, .la-monitor-stop .la-monitor-stop__stop { animation: none !important; } }
`

export function MonitorStopIcon({ size = 24, animate, className, ...props }: MonitorStopIconProps) {
  const id = `la-monitor-stop-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-monitor-stop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <rect className="la-monitor-stop__stop" fill="#000" x="9" y="7" width="6" height="6" rx="1" />
            <path className="la-monitor-stop__hole" fill="#000" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-monitor-stop__hole" fill="#fff" stroke="#fff" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </mask>
      </defs>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <rect className="la-monitor-stop__stop" x="9" y="7" width="6" height="6" rx="1" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-monitor-stop__fx-ink" fill="currentColor" stroke="none" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      </g>
    </svg>
  )
}

export default MonitorStopIcon
