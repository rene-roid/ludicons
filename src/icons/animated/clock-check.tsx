import { type SVGProps, useId } from 'react'

export interface ClockCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On time: the long hand sweeps once round the dial with a wedge of ink trailing behind it, and as it comes to rest
// the tick, which had drawn back like a pen, is flicked out. Lucide draws both hands as one path, so two stand-ins
// take over while the long one turns.
const css = `
.la-clock-check .la-clock-check__fx-minute { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-clock-check .la-clock-check__fx-hour, .la-clock-check .la-clock-check__fx-ink { opacity: 0; }
.la-clock-check:hover .la-clock-check__hands, .la-clock-check.la-on .la-clock-check__hands { animation: la-clock-check-hands 1.08s both; }
.la-clock-check:hover .la-clock-check__fx-hour, .la-clock-check.la-on .la-clock-check__fx-hour { animation: la-clock-check-hour 1.08s both; }
.la-clock-check:hover .la-clock-check__fx-minute, .la-clock-check.la-on .la-clock-check__fx-minute { animation: la-clock-check-minute 1.08s both; }
.la-clock-check:hover .la-clock-check__fx-ink, .la-clock-check.la-on .la-clock-check__fx-ink { animation: la-clock-check-ink 1.08s both; }
.la-clock-check:hover .la-clock-check__tick, .la-clock-check.la-on .la-clock-check__tick { animation: la-clock-check-tick 1.08s both; }
@keyframes la-clock-check-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  76.11%, 100% { opacity: 1; }
}
@keyframes la-clock-check-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  76.11%, 100% { opacity: 0; }
}
@keyframes la-clock-check-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  75.93% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  76.11%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clock-check-ink {
  0% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.17% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  8.33% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  12.5% { opacity: 1; stroke-dasharray: 0.026 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  16.67% { opacity: 1; stroke-dasharray: 0.088 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  20.83% { opacity: 1; stroke-dasharray: 0.176 2.1; stroke-dashoffset: -0.008; animation-timing-function: linear; }
  25% { opacity: 1; stroke-dasharray: 0.283 2.1; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  29.17% { opacity: 1; stroke-dasharray: 0.384 2.1; stroke-dashoffset: -0.073; animation-timing-function: linear; }
  33.33% { opacity: 1; stroke-dasharray: 0.442 2.1; stroke-dashoffset: -0.142; animation-timing-function: linear; }
  37.5% { opacity: 1; stroke-dasharray: 0.439 2.1; stroke-dashoffset: -0.246; animation-timing-function: linear; }
  41.67% { opacity: 1; stroke-dasharray: 0.381 2.1; stroke-dashoffset: -0.381; animation-timing-function: linear; }
  45.83% { opacity: 1; stroke-dasharray: 0.3 2.1; stroke-dashoffset: -0.522; animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 0.223 2.1; stroke-dashoffset: -0.643; animation-timing-function: linear; }
  54.17% { opacity: 1; stroke-dasharray: 0.161 2.1; stroke-dashoffset: -0.739; animation-timing-function: linear; }
  58.33% { opacity: 1; stroke-dasharray: 0.113 2.1; stroke-dashoffset: -0.812; animation-timing-function: linear; }
  62.5% { opacity: 1; stroke-dasharray: 0.076 2.1; stroke-dashoffset: -0.867; animation-timing-function: linear; }
  66.67% { opacity: 1; stroke-dasharray: 0.045 2.1; stroke-dashoffset: -0.91; animation-timing-function: linear; }
  70.83% { opacity: 1; stroke-dasharray: 0.021 2.1; stroke-dashoffset: -0.941; animation-timing-function: linear; }
  75% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.965; animation-timing-function: linear; }
  79.17% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.981; animation-timing-function: linear; }
  83.33% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.992; animation-timing-function: linear; }
  87.5% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  91.67% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  92.13%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; }
}
@keyframes la-clock-check-tick {
  0%, 38.89% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.5; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  83.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-check .la-clock-check__hands, .la-clock-check .la-clock-check__fx-hour, .la-clock-check .la-clock-check__fx-minute, .la-clock-check .la-clock-check__fx-ink, .la-clock-check .la-clock-check__tick { animation: none !important; } }
`

export function ClockCheckIcon({ size = 24, animate, className, ...props }: ClockCheckIconProps) {
  const id = `la-clock-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={5}>
            <path d="m16 19 2 2 4-4" />
          </g>
        </mask>
      </defs>
      <path d="M21.95 13a10 10 0 1 0-8.685 8.92" />
      <g mask={`url(#${id}-dial)`}>
        <circle className="la-clock-check__fx-ink" cx="12" cy="12" r="7.5" strokeWidth={4} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      </g>
      <path className="la-clock-check__hands" d="M12 6v6l4 2" />
      <path className="la-clock-check__fx-hour" d="M12 12l4 2" />
      <path className="la-clock-check__fx-minute" d="M12 6v6" />
      <path className="la-clock-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default ClockCheckIcon
