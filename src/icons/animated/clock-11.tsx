import { type SVGProps, useId } from 'react'

export interface Clock11IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An hour goes by: the long hand sweeps once round the dial with a wedge of ink trailing behind it, which closes up
// and disappears as the hand comes to rest. The short hand stays on the time shown. Lucide draws both hands as one
// path, so two stand-ins take over while the long one turns.
const css = `
.la-clock-11 .la-clock-11__fx-minute { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-clock-11 .la-clock-11__fx-hour, .la-clock-11 .la-clock-11__fx-ink { opacity: 0; }
.la-clock-11:hover .la-clock-11__hands, .la-clock-11.la-on .la-clock-11__hands { animation: la-clock-11-hands 1.02s both; }
.la-clock-11:hover .la-clock-11__fx-hour, .la-clock-11.la-on .la-clock-11__fx-hour { animation: la-clock-11-hour 1.02s both; }
.la-clock-11:hover .la-clock-11__fx-minute, .la-clock-11.la-on .la-clock-11__fx-minute { animation: la-clock-11-minute 1.02s both; }
.la-clock-11:hover .la-clock-11__fx-ink, .la-clock-11.la-on .la-clock-11__fx-ink { animation: la-clock-11-ink 1.02s both; }
@keyframes la-clock-11-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  80.59%, 100% { opacity: 1; }
}
@keyframes la-clock-11-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  80.59%, 100% { opacity: 0; }
}
@keyframes la-clock-11-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  80.39% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  80.59%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clock-11-ink {
  0% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.41% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  8.82% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.24% { opacity: 1; stroke-dasharray: 0.026 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  17.65% { opacity: 1; stroke-dasharray: 0.088 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  22.06% { opacity: 1; stroke-dasharray: 0.176 2.1; stroke-dashoffset: -0.008; animation-timing-function: linear; }
  26.47% { opacity: 1; stroke-dasharray: 0.283 2.1; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  30.88% { opacity: 1; stroke-dasharray: 0.384 2.1; stroke-dashoffset: -0.073; animation-timing-function: linear; }
  35.29% { opacity: 1; stroke-dasharray: 0.442 2.1; stroke-dashoffset: -0.142; animation-timing-function: linear; }
  39.71% { opacity: 1; stroke-dasharray: 0.439 2.1; stroke-dashoffset: -0.246; animation-timing-function: linear; }
  44.12% { opacity: 1; stroke-dasharray: 0.381 2.1; stroke-dashoffset: -0.381; animation-timing-function: linear; }
  48.53% { opacity: 1; stroke-dasharray: 0.3 2.1; stroke-dashoffset: -0.522; animation-timing-function: linear; }
  52.94% { opacity: 1; stroke-dasharray: 0.223 2.1; stroke-dashoffset: -0.643; animation-timing-function: linear; }
  57.35% { opacity: 1; stroke-dasharray: 0.161 2.1; stroke-dashoffset: -0.739; animation-timing-function: linear; }
  61.76% { opacity: 1; stroke-dasharray: 0.113 2.1; stroke-dashoffset: -0.812; animation-timing-function: linear; }
  66.18% { opacity: 1; stroke-dasharray: 0.076 2.1; stroke-dashoffset: -0.867; animation-timing-function: linear; }
  70.59% { opacity: 1; stroke-dasharray: 0.045 2.1; stroke-dashoffset: -0.91; animation-timing-function: linear; }
  75% { opacity: 1; stroke-dasharray: 0.021 2.1; stroke-dashoffset: -0.941; animation-timing-function: linear; }
  79.41% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.965; animation-timing-function: linear; }
  83.82% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.981; animation-timing-function: linear; }
  88.24% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.992; animation-timing-function: linear; }
  92.65% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  97.06% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  97.55%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-11 .la-clock-11__hands, .la-clock-11 .la-clock-11__fx-hour, .la-clock-11 .la-clock-11__fx-minute, .la-clock-11 .la-clock-11__fx-ink { animation: none !important; } }
`

export function Clock11Icon({ size = 24, animate, className, ...props }: Clock11IconProps) {
  const id = `la-clock-11-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-11${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-dial)`}>
        <circle className="la-clock-11__fx-ink" cx="12" cy="12" r="7.5" strokeWidth={4} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      </g>
      <path className="la-clock-11__hands" d="M12 6v6l-2-4" />
      <path className="la-clock-11__fx-hour" d="M12 12l-2-4" />
      <path className="la-clock-11__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default Clock11Icon
