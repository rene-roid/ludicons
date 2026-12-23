import type { SVGProps } from 'react'

export interface MonitorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Screensaver: the logo drifts across the idle screen, bounces off the walls and lands dead in the corner, the hit everyone waits
// for: it blinks in triumph and the knock tips the screen on its stand.
const css = `
.la-monitor__screen { transform-box: view-box; transform-origin: 12px 17px; }
.la-monitor__fx-logo { opacity: 0; }
.la-monitor:hover .la-monitor__screen, .la-monitor.la-on .la-monitor__screen { animation: la-monitor-knock 1.25s both; }
.la-monitor:hover .la-monitor__fx-logo, .la-monitor.la-on .la-monitor__fx-logo { animation: la-monitor-drift 1.25s both, la-monitor-blink 1.25s steps(1, end) both; }
@keyframes la-monitor-knock {
  0%, 66% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 76% { transform: rotate(4.5deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-monitor-drift {
  0%, 4% { transform: translate(15px, 13px); animation-timing-function: linear; }
  25% { transform: translate(9px, 7px); animation-timing-function: linear; }
  32% { transform: translate(7px, 9px); animation-timing-function: linear; }
  45% { transform: translate(11px, 13px); animation-timing-function: linear; }
  66%, 100% { transform: translate(17px, 7px); }
}
@keyframes la-monitor-blink {
  0% { opacity: 0; }
  4% { opacity: 1; }
  72% { opacity: 0; }
  78% { opacity: 1; }
  84% { opacity: 0; }
  90% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor .la-monitor__screen, .la-monitor .la-monitor__fx-logo { animation: none !important; } }
`

export function MonitorIcon({ size = 24, animate, className, ...props }: MonitorIconProps) {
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
      <g className="la-monitor__screen">
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <rect className="la-monitor__fx-logo" x="-3" y="-2" width="6" height="4" rx="1.6" fill="currentColor" stroke="none" />
      </g>
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  )
}

export default MonitorIcon
