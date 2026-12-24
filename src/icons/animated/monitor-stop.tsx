import { useId, type SVGProps } from 'react'

export interface MonitorStopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stopped dead, as in circle-stop: the square winds back and spins up in the middle of the screen, halts at
// once, dead square and solid, and holds; then it opens from its middle again.
const css = `
.la-monitor-stop .la-monitor-stop__stop, .la-monitor-stop .la-monitor-stop__fx-ink, .la-monitor-stop .la-monitor-stop__hole { transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-stop .la-monitor-stop__fx-ink { opacity: 0; }
.la-monitor-stop .la-monitor-stop__hole { transform: scale(0); }
.la-monitor-stop:hover .la-monitor-stop__stop, .la-monitor-stop.la-on .la-monitor-stop__stop { animation: la-monitor-stop-spin 1s both; }
.la-monitor-stop:hover .la-monitor-stop__fx-ink, .la-monitor-stop.la-on .la-monitor-stop__fx-ink { animation: la-monitor-stop-ink 1s both; }
.la-monitor-stop:hover .la-monitor-stop__hole, .la-monitor-stop.la-on .la-monitor-stop__hole { animation: la-monitor-stop-clear 1s both; }
@keyframes la-monitor-stop-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: rotate(-18deg) scale(.92); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  50% { transform: rotate(360deg) scale(.92); animation-timing-function: steps(1, end); }
  50.1% { transform: scale(1.2); animation-timing-function: linear; }
  72% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-monitor-stop-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-monitor-stop-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  77% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.9% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-stop .la-monitor-stop__stop, .la-monitor-stop .la-monitor-stop__fx-ink, .la-monitor-stop .la-monitor-stop__hole { animation: none !important; } }
`

export function MonitorStopIcon({ size = 24, animate, className, ...props }: MonitorStopIconProps) {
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
      className={`la-monitor-stop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-monitor-stop-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-monitor-stop__hole" fill="#000" stroke="none" d="M9 7h6v6H9z" />
        </mask>
      </defs>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <g className="la-monitor-stop__stop">
        <rect x="9" y="7" width="6" height="6" rx="1" />
        <g mask={`url(#la-monitor-stop-ink-${uid})`}>
          <path className="la-monitor-stop__fx-ink" fill="currentColor" stroke="none" d="M9 7h6v6H9z" />
        </g>
      </g>
    </svg>
  )
}

export default MonitorStopIcon
