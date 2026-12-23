import type { SVGProps } from 'react'

export interface FolderClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped on the desk (shared by the folder-* icons): the folder hops, tilted, and lands with a thud. Time runs: the hands (__fx stand-ins, geared 2 to 1) whirl round the dial and stop at the same time.
const css = `
.la-folder-clock__folder { transform-box: view-box; transform-origin: 12px 12px; }
.la-folder-clock__fx-minute, .la-folder-clock__fx-hour { transform-box: view-box; transform-origin: 17px 17.2px; opacity: 0; }
.la-folder-clock:hover .la-folder-clock__folder, .la-folder-clock.la-on .la-folder-clock__folder { animation: la-folder-clock-hop .42s both; }
.la-folder-clock:hover .la-folder-clock__hands, .la-folder-clock.la-on .la-folder-clock__hands { animation: la-folder-clock-swap 1.2s steps(1, end) both; }
.la-folder-clock:hover .la-folder-clock__fx-minute, .la-folder-clock.la-on .la-folder-clock__fx-minute { animation: la-folder-clock-minute 1.2s both, la-folder-clock-show 1.2s steps(1, end) both; }
.la-folder-clock:hover .la-folder-clock__fx-hour, .la-folder-clock.la-on .la-folder-clock__fx-hour { animation: la-folder-clock-hour 1.2s both, la-folder-clock-show 1.2s steps(1, end) both; }
@keyframes la-folder-clock-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  38% { transform: translateY(-2px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-folder-clock-swap {
  0% { opacity: 1; }
  16% { opacity: 0; }
  92%, 100% { opacity: 1; }
}
@keyframes la-folder-clock-minute {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92%, 100% { transform: rotate(720deg); }
}
@keyframes la-folder-clock-hour {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92%, 100% { transform: rotate(360deg); }
}
@keyframes la-folder-clock-show {
  0% { opacity: 0; }
  16% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-clock .la-folder-clock__folder, .la-folder-clock .la-folder-clock__hands, .la-folder-clock .la-folder-clock__fx-minute, .la-folder-clock .la-folder-clock__fx-hour { animation: none !important; } }
`

export function FolderClockIcon({ size = 24, animate, className, ...props }: FolderClockIconProps) {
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
      className={`la-folder-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-folder-clock__folder">
        <path d="M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516" />
        <circle cx="17" cy="17" r="5" />
        <path className="la-folder-clock__hands" d="M17 15.5v1.7l1 .625" />
        <path className="la-folder-clock__fx-minute" d="M17 17.2v-2.4" />
        <path className="la-folder-clock__fx-hour" d="m17 17.2 1 .625" />
      </g>
    </svg>
  )
}

export default FolderClockIcon
