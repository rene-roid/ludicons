import { type SVGProps, useId } from 'react'

export interface WarehouseWavesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// High water: the waves roll and the water rises solid from the bottom, lifting the top wave until the walls
// and the door stand in it, and then it sinks away again.
const css = `
.la-warehouse-waves .la-warehouse-waves__fx-roll { opacity: 0; }
.la-warehouse-waves:hover .la-warehouse-waves__wave, .la-warehouse-waves.la-on .la-warehouse-waves__wave { animation: la-warehouse-waves-waves 1.05s both; }
.la-warehouse-waves:hover .la-warehouse-waves__fx-roll, .la-warehouse-waves.la-on .la-warehouse-waves__fx-roll { animation: la-warehouse-waves-rolls 1.05s both; }
.la-warehouse-waves:hover .la-warehouse-waves__fx-roll-x, .la-warehouse-waves.la-on .la-warehouse-waves__fx-roll-x { animation: la-warehouse-waves-x 1.05s both; }
.la-warehouse-waves:hover .la-warehouse-waves__fx-roll-sea, .la-warehouse-waves.la-on .la-warehouse-waves__fx-roll-sea { animation: la-warehouse-waves-sea 1.05s both; }
.la-warehouse-waves:hover .la-warehouse-waves__fx-roll-top, .la-warehouse-waves.la-on .la-warehouse-waves__fx-roll-top { animation: la-warehouse-waves-top 1.05s both; }
.la-warehouse-waves:hover .la-warehouse-waves__fx-roll-level, .la-warehouse-waves.la-on .la-warehouse-waves__fx-roll-level { animation: la-warehouse-waves-level 1.05s both; }
@keyframes la-warehouse-waves-waves {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.48% { opacity: 0; animation-timing-function: steps(1, end); }
  98.57%, 100% { opacity: 1; }
}
@keyframes la-warehouse-waves-rolls {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.48% { opacity: 1; animation-timing-function: steps(1, end); }
  98.57%, 100% { opacity: 0; }
}
@keyframes la-warehouse-waves-x {
  0% { transform: none; stroke-dasharray: 2.2 3.3; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.45, .2, .55, .8); }
  98.57%, 100% { transform: translate(10px, 0px); stroke-dasharray: 2.2 3.3; stroke-dashoffset: 0; }
}
@keyframes la-warehouse-waves-sea {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, .2, .55, .8); }
  98.57%, 100% { transform: translate(10px, 0px); }
}
@keyframes la-warehouse-waves-top {
  0%, 18.1% { transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  41.9%, 59.05% { transform: translate(0px, -5px); animation-timing-function: cubic-bezier(.6, 0, .7, .4); }
  80.95%, 100% { transform: none; }
}
@keyframes la-warehouse-waves-level {
  0%, 4.76% { transform: translate(0px, 5px); animation-timing-function: linear; }
  18.1% { transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  41.9%, 59.05% { transform: translate(0px, -5px); animation-timing-function: cubic-bezier(.6, 0, .7, .4); }
  80.95% { transform: none; animation-timing-function: linear; }
  91.43%, 100% { transform: translate(0px, 5px); }
}
@media (prefers-reduced-motion: reduce) { .la-warehouse-waves .la-warehouse-waves__wave, .la-warehouse-waves .la-warehouse-waves__fx-roll, .la-warehouse-waves .la-warehouse-waves__fx-roll-x, .la-warehouse-waves .la-warehouse-waves__fx-roll-sea, .la-warehouse-waves .la-warehouse-waves__fx-roll-top, .la-warehouse-waves .la-warehouse-waves__fx-roll-level { animation: none !important; } }
`

export function WarehouseWavesIcon({ size = 24, animate, className, ...props }: WarehouseWavesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const seaId = `la-warehouse-waves-sea-${uid}`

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
      className={`la-warehouse-waves${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={seaId}>
          <path d="M2 5h20v16H2z" />
        </clipPath>
      </defs>
      <path d="M2 11V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8v3" />
      <path d="M6 11v-1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
      <path className="la-warehouse-waves__wave" d="M2 16q2.5 2 5 0t5 0 5 0 5 0" />
      <path className="la-warehouse-waves__wave" d="M2 21q2.5 2 5 0t5 0 5 0 5 0" />
      <g className="la-warehouse-waves__fx-roll">
        <g clipPath={`url(#${seaId})`}>
          <g className="la-warehouse-waves__fx-roll-level">
            <path className="la-warehouse-waves__fx-roll-sea" fill="currentColor" stroke="none" d="M-8 16q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0v12H-8z" />
          </g>
        </g>
        <g className="la-warehouse-waves__fx-roll-top">
          <path className="la-warehouse-waves__fx-roll-x" pathLength={3.3} d="M-8 16q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0" />
        </g>
        <path className="la-warehouse-waves__fx-roll-x" pathLength={3.3} d="M-8 21q2.5 2 5 0t5 0 5 0 5 0 5 0 5 0" />
      </g>
    </svg>
  )
}

export default WarehouseWavesIcon
