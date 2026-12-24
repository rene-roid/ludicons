import { useId, type SVGProps } from 'react'

export interface MonitorDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A notification: the dot is pressed in and springs back solid, two lines of a message shoot out of it across
// the screen and stay to be read, then run back in and the dot clears.
const css = `
.la-monitor-dot .la-monitor-dot__fx-one, .la-monitor-dot .la-monitor-dot__fx-two { opacity: 0; }
.la-monitor-dot .la-monitor-dot__dot, .la-monitor-dot .la-monitor-dot__fx-ink, .la-monitor-dot .la-monitor-dot__hole { transform-box: view-box; transform-origin: 19px 6px; }
.la-monitor-dot .la-monitor-dot__fx-ink, .la-monitor-dot .la-monitor-dot__hole { transform: scale(0); }
.la-monitor-dot:hover .la-monitor-dot__dot, .la-monitor-dot.la-on .la-monitor-dot__dot { animation: la-monitor-dot-pop .98s both; }
.la-monitor-dot:hover .la-monitor-dot__fx-ink, .la-monitor-dot.la-on .la-monitor-dot__fx-ink { animation: la-monitor-dot-fill .98s both; }
.la-monitor-dot:hover .la-monitor-dot__hole, .la-monitor-dot.la-on .la-monitor-dot__hole { animation: la-monitor-dot-clear .98s both; }
.la-monitor-dot:hover .la-monitor-dot__fx-one, .la-monitor-dot.la-on .la-monitor-dot__fx-one { animation: la-monitor-dot-one .98s both; }
.la-monitor-dot:hover .la-monitor-dot__fx-two, .la-monitor-dot.la-on .la-monitor-dot__fx-two { animation: la-monitor-dot-two .98s both; }
@keyframes la-monitor-dot-pop {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.27%, 16.33% { transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.57%, 100% { transform: none; }
}
@keyframes la-monitor-dot-fill {
  0% { transform: scale(0); animation-timing-function: linear; }
  9.18% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.33% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-monitor-dot-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  80.61% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.9% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-monitor-dot-one {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  22.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.82%, 66.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  81.73%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@keyframes la-monitor-dot-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  29.59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.02%, 71.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  87.86%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-dot .la-monitor-dot__dot, .la-monitor-dot .la-monitor-dot__fx-ink, .la-monitor-dot .la-monitor-dot__hole, .la-monitor-dot .la-monitor-dot__fx-one, .la-monitor-dot .la-monitor-dot__fx-two { animation: none !important; } }
`

export function MonitorDotIcon({ size = 24, animate, className, ...props }: MonitorDotIconProps) {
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
      className={`la-monitor-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-monitor-dot-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-monitor-dot__hole" cx="19" cy="6" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <path d="M22 12.307V15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.693" />
      <path className="la-monitor-dot__fx-one" pathLength={1} d="M12 8H6" />
      <path className="la-monitor-dot__fx-two" pathLength={1} d="M17 12.3H6" />
      <g className="la-monitor-dot__dot">
        <circle cx="19" cy="6" r="3" />
        <g mask={`url(#la-monitor-dot-ink-${uid})`}>
          <circle className="la-monitor-dot__fx-ink" cx="19" cy="6" r="3" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MonitorDotIcon
