import { type SVGProps, useId } from 'react'

export interface ClockXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time ran out: the long hand sweeps once round the dial with a wedge of ink trailing behind it, and as it comes to
// rest the X, which had drawn back into its corners, is struck again stroke by stroke. Lucide draws both hands as one
// path, so two stand-ins take over while the long one turns.
const css = `
.la-clock-x .la-clock-x__fx-minute { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-clock-x .la-clock-x__fx-hour, .la-clock-x .la-clock-x__fx-ink { opacity: 0; }
.la-clock-x:hover .la-clock-x__hands, .la-clock-x.la-on .la-clock-x__hands { animation: la-clock-x-hands 1.14s both; }
.la-clock-x:hover .la-clock-x__fx-hour, .la-clock-x.la-on .la-clock-x__fx-hour { animation: la-clock-x-hour 1.14s both; }
.la-clock-x:hover .la-clock-x__fx-minute, .la-clock-x.la-on .la-clock-x__fx-minute { animation: la-clock-x-minute 1.14s both; }
.la-clock-x:hover .la-clock-x__fx-ink, .la-clock-x.la-on .la-clock-x__fx-ink { animation: la-clock-x-ink 1.14s both; }
.la-clock-x:hover .la-clock-x__cut-1, .la-clock-x.la-on .la-clock-x__cut-1 { animation: la-clock-x-cut-1 1.14s both; }
.la-clock-x:hover .la-clock-x__cut-2, .la-clock-x.la-on .la-clock-x__cut-2 { animation: la-clock-x-cut-2 1.14s both; }
@keyframes la-clock-x-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  72.11%, 100% { opacity: 1; }
}
@keyframes la-clock-x-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  72.11%, 100% { opacity: 0; }
}
@keyframes la-clock-x-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  71.93% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  72.11%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clock-x-ink {
  0% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  3.95% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  7.89% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  11.84% { opacity: 1; stroke-dasharray: 0.026 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  15.79% { opacity: 1; stroke-dasharray: 0.088 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.74% { opacity: 1; stroke-dasharray: 0.176 2.1; stroke-dashoffset: -0.008; animation-timing-function: linear; }
  23.68% { opacity: 1; stroke-dasharray: 0.283 2.1; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  27.63% { opacity: 1; stroke-dasharray: 0.384 2.1; stroke-dashoffset: -0.073; animation-timing-function: linear; }
  31.58% { opacity: 1; stroke-dasharray: 0.442 2.1; stroke-dashoffset: -0.142; animation-timing-function: linear; }
  35.53% { opacity: 1; stroke-dasharray: 0.439 2.1; stroke-dashoffset: -0.246; animation-timing-function: linear; }
  39.47% { opacity: 1; stroke-dasharray: 0.381 2.1; stroke-dashoffset: -0.381; animation-timing-function: linear; }
  43.42% { opacity: 1; stroke-dasharray: 0.3 2.1; stroke-dashoffset: -0.522; animation-timing-function: linear; }
  47.37% { opacity: 1; stroke-dasharray: 0.223 2.1; stroke-dashoffset: -0.643; animation-timing-function: linear; }
  51.32% { opacity: 1; stroke-dasharray: 0.161 2.1; stroke-dashoffset: -0.739; animation-timing-function: linear; }
  55.26% { opacity: 1; stroke-dasharray: 0.113 2.1; stroke-dashoffset: -0.812; animation-timing-function: linear; }
  59.21% { opacity: 1; stroke-dasharray: 0.076 2.1; stroke-dashoffset: -0.867; animation-timing-function: linear; }
  63.16% { opacity: 1; stroke-dasharray: 0.045 2.1; stroke-dashoffset: -0.91; animation-timing-function: linear; }
  67.11% { opacity: 1; stroke-dasharray: 0.021 2.1; stroke-dashoffset: -0.941; animation-timing-function: linear; }
  71.05% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.965; animation-timing-function: linear; }
  75% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.981; animation-timing-function: linear; }
  78.95% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.992; animation-timing-function: linear; }
  82.89% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  86.84% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  87.28%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; }
}
@keyframes la-clock-x-cut-1 {
  0%, 33.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: linear; }
  52.63% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  70.18%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clock-x-cut-2 {
  0%, 40.35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.14% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: linear; }
  68.42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  85.96%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-x .la-clock-x__hands, .la-clock-x .la-clock-x__fx-hour, .la-clock-x .la-clock-x__fx-minute, .la-clock-x .la-clock-x__fx-ink, .la-clock-x .la-clock-x__cut-1, .la-clock-x .la-clock-x__cut-2 { animation: none !important; } }
`

export function ClockXIcon({ size = 24, animate, className, ...props }: ClockXIconProps) {
  const id = `la-clock-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={5}>
            <path d="m17 17 5 5" />
            <path d="m22 17-5 5" />
          </g>
        </mask>
      </defs>
      <path d="M13 21.95A10 10 0 1 1 21.95 13" />
      <g mask={`url(#${id}-dial)`}>
        <circle className="la-clock-x__fx-ink" cx="12" cy="12" r="7.5" strokeWidth={4} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      </g>
      <path className="la-clock-x__hands" d="M12 6v6l3.034 1.517" />
      <path className="la-clock-x__fx-hour" d="M12 12l3.034 1.517" />
      <path className="la-clock-x__fx-minute" d="M12 6v6" />
      <path className="la-clock-x__cut-1" pathLength={1} d="m17 17 5 5" />
      <path className="la-clock-x__cut-2" pathLength={1} d="m22 17-5 5" />
    </svg>
  )
}

export default ClockXIcon
