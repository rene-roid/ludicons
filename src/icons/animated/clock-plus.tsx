import { type SVGProps, useId } from 'react'

export interface ClockPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An hour more: the plus is pressed in, and as it comes back out the long hand sweeps once round the dial with a
// wedge of ink trailing behind it, which closes up and disappears as the hand comes to rest. Lucide draws both hands
// as one path, so two stand-ins take over while the long one turns.
const css = `
.la-clock-plus .la-clock-plus__fx-minute { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-clock-plus .la-clock-plus__fx-hour, .la-clock-plus .la-clock-plus__fx-ink { opacity: 0; }
.la-clock-plus .la-clock-plus__plus { transform-box: view-box; transform-origin: 19px 19px; }
.la-clock-plus:hover .la-clock-plus__hands, .la-clock-plus.la-on .la-clock-plus__hands { animation: la-clock-plus-hands 1.16s both; }
.la-clock-plus:hover .la-clock-plus__fx-hour, .la-clock-plus.la-on .la-clock-plus__fx-hour { animation: la-clock-plus-hour 1.16s both; }
.la-clock-plus:hover .la-clock-plus__fx-minute, .la-clock-plus.la-on .la-clock-plus__fx-minute { animation: la-clock-plus-minute 1.16s both; }
.la-clock-plus:hover .la-clock-plus__fx-ink, .la-clock-plus.la-on .la-clock-plus__fx-ink { animation: la-clock-plus-ink 1.16s both; }
.la-clock-plus:hover .la-clock-plus__plus, .la-clock-plus.la-on .la-clock-plus__plus { animation: la-clock-plus-plus 1.16s both; }
@keyframes la-clock-plus-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.16% { opacity: 0; animation-timing-function: steps(1, end); }
  82.93%, 100% { opacity: 1; }
}
@keyframes la-clock-plus-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.16% { opacity: 1; animation-timing-function: steps(1, end); }
  82.93%, 100% { opacity: 0; }
}
@keyframes la-clock-plus-minute {
  0%, 12.07% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12.16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  82.76% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  82.93%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clock-plus-ink {
  0%, 12.07% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  15.95% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.83% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  23.71% { opacity: 1; stroke-dasharray: 0.026 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  27.59% { opacity: 1; stroke-dasharray: 0.088 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  31.47% { opacity: 1; stroke-dasharray: 0.176 2.1; stroke-dashoffset: -0.008; animation-timing-function: linear; }
  35.34% { opacity: 1; stroke-dasharray: 0.283 2.1; stroke-dashoffset: -0.031; animation-timing-function: linear; }
  39.22% { opacity: 1; stroke-dasharray: 0.384 2.1; stroke-dashoffset: -0.073; animation-timing-function: linear; }
  43.1% { opacity: 1; stroke-dasharray: 0.442 2.1; stroke-dashoffset: -0.142; animation-timing-function: linear; }
  46.98% { opacity: 1; stroke-dasharray: 0.439 2.1; stroke-dashoffset: -0.246; animation-timing-function: linear; }
  50.86% { opacity: 1; stroke-dasharray: 0.381 2.1; stroke-dashoffset: -0.381; animation-timing-function: linear; }
  54.74% { opacity: 1; stroke-dasharray: 0.3 2.1; stroke-dashoffset: -0.522; animation-timing-function: linear; }
  58.62% { opacity: 1; stroke-dasharray: 0.223 2.1; stroke-dashoffset: -0.643; animation-timing-function: linear; }
  62.5% { opacity: 1; stroke-dasharray: 0.161 2.1; stroke-dashoffset: -0.739; animation-timing-function: linear; }
  66.38% { opacity: 1; stroke-dasharray: 0.113 2.1; stroke-dashoffset: -0.812; animation-timing-function: linear; }
  70.26% { opacity: 1; stroke-dasharray: 0.076 2.1; stroke-dashoffset: -0.867; animation-timing-function: linear; }
  74.14% { opacity: 1; stroke-dasharray: 0.045 2.1; stroke-dashoffset: -0.91; animation-timing-function: linear; }
  78.02% { opacity: 1; stroke-dasharray: 0.021 2.1; stroke-dashoffset: -0.941; animation-timing-function: linear; }
  81.9% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.965; animation-timing-function: linear; }
  85.78% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.981; animation-timing-function: linear; }
  89.66% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.992; animation-timing-function: linear; }
  93.53% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  97.41% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; animation-timing-function: linear; }
  97.84%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -1.01; }
}
@keyframes la-clock-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.93% { transform: scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.21%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-plus .la-clock-plus__hands, .la-clock-plus .la-clock-plus__fx-hour, .la-clock-plus .la-clock-plus__fx-minute, .la-clock-plus .la-clock-plus__fx-ink, .la-clock-plus .la-clock-plus__plus { animation: none !important; } }
`

export function ClockPlusIcon({ size = 24, animate, className, ...props }: ClockPlusIconProps) {
  const id = `la-clock-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={5}>
            <path d="M16 19h6" />
            <path d="M19 16v6" />
          </g>
        </mask>
      </defs>
      <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
      <g mask={`url(#${id}-dial)`}>
        <circle className="la-clock-plus__fx-ink" cx="12" cy="12" r="7.5" strokeWidth={4} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      </g>
      <path className="la-clock-plus__hands" d="M12 6v6l3.644 1.822" />
      <path className="la-clock-plus__fx-hour" d="M12 12l3.644 1.822" />
      <path className="la-clock-plus__fx-minute" d="M12 6v6" />
      <g className="la-clock-plus__plus">
        <path d="M16 19h6" />
        <path d="M19 16v6" />
      </g>
    </svg>
  )
}

export default ClockPlusIcon
