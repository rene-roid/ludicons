import { type SVGProps, useId } from 'react'

export interface ClockExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time is up: the long hand sweeps once round the dial with a wedge of ink trailing behind it, and as it comes to
// rest the exclamation mark, which had drawn itself up short, shoots down to its full length. Lucide draws both hands
// as one path, so two stand-ins take over while the long one turns.
const css = `
.la-clock-exclamation-point .la-clock-exclamation-point__fx-minute { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-clock-exclamation-point .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point .la-clock-exclamation-point__fx-ink { opacity: 0; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__hands, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__hands { animation: la-clock-exclamation-point-hands 1.08s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-hour { animation: la-clock-exclamation-point-hour 1.08s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-minute { animation: la-clock-exclamation-point-minute 1.08s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-ink, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-ink { animation: la-clock-exclamation-point-ink 1.08s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__stem, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__stem { animation: la-clock-exclamation-point-stem 1.08s both; }
@keyframes la-clock-exclamation-point-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  76.11%, 100% { opacity: 1; }
}
@keyframes la-clock-exclamation-point-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  76.11%, 100% { opacity: 0; }
}
@keyframes la-clock-exclamation-point-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  75.93% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  76.11%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clock-exclamation-point-ink {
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
@keyframes la-clock-exclamation-point-stem {
  0%, 38.89% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  83.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-exclamation-point .la-clock-exclamation-point__hands, .la-clock-exclamation-point .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point .la-clock-exclamation-point__fx-ink, .la-clock-exclamation-point .la-clock-exclamation-point__stem { animation: none !important; } }
`

export function ClockExclamationPointIcon({ size = 24, animate, className, ...props }: ClockExclamationPointIconProps) {
  const id = `la-clock-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={5} d="M20 12v9" />
        </mask>
      </defs>
      <path d="M21.25 8.2A10 10 0 1 0 16 21.16" />
      <g mask={`url(#${id}-dial)`}>
        <circle className="la-clock-exclamation-point__fx-ink" cx="12" cy="12" r="7.5" strokeWidth={4} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      </g>
      <path className="la-clock-exclamation-point__hands" d="M12 6v6l4 2" />
      <path className="la-clock-exclamation-point__fx-hour" d="M12 12l4 2" />
      <path className="la-clock-exclamation-point__fx-minute" d="M12 6v6" />
      <path className="la-clock-exclamation-point__stem" pathLength={1} d="M20 12v5" />
      <path d="M20 21h.01" />
    </svg>
  )
}

export default ClockExclamationPointIcon
