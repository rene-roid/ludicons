import { type SVGProps, useId } from 'react'

export interface ClockFadingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An hour goes by: the long hand sweeps once round the dial with a wedge of ink trailing behind it, which closes up
// and disappears as the hand comes to rest. The short hand stays on the time shown. Lucide draws both hands as one
// path, so two stand-ins take over while the long one turns.
const css = `
.la-clock-fading .la-clock-fading__fx-minute { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-clock-fading .la-clock-fading__fx-hour, .la-clock-fading .la-clock-fading__fx-ink { opacity: 0; }
.la-clock-fading:hover .la-clock-fading__hands, .la-clock-fading.la-on .la-clock-fading__hands { animation: la-clock-fading-hands 1.02s both; }
.la-clock-fading:hover .la-clock-fading__fx-hour, .la-clock-fading.la-on .la-clock-fading__fx-hour { animation: la-clock-fading-hour 1.02s both; }
.la-clock-fading:hover .la-clock-fading__fx-minute, .la-clock-fading.la-on .la-clock-fading__fx-minute { animation: la-clock-fading-minute 1.02s both; }
.la-clock-fading:hover .la-clock-fading__fx-ink, .la-clock-fading.la-on .la-clock-fading__fx-ink { animation: la-clock-fading-ink 1.02s both; }
@keyframes la-clock-fading-hands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.1% { opacity: 0; animation-timing-function: steps(1, end); }
  80.59%, 100% { opacity: 1; }
}
@keyframes la-clock-fading-hour {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  80.59%, 100% { opacity: 0; }
}
@keyframes la-clock-fading-minute {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  80.39% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  80.59%, 100% { opacity: 0; transform: none; }
}
@keyframes la-clock-fading-ink {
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
@media (prefers-reduced-motion: reduce) { .la-clock-fading .la-clock-fading__hands, .la-clock-fading .la-clock-fading__fx-hour, .la-clock-fading .la-clock-fading__fx-minute, .la-clock-fading .la-clock-fading__fx-ink { animation: none !important; } }
`

export function ClockFadingIcon({ size = 24, animate, className, ...props }: ClockFadingIconProps) {
  const id = `la-clock-fading-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-fading${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dial`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M12 2a10 10 0 0 1 7.38 16.75" />
      <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
      <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
      <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
      <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      <g mask={`url(#${id}-dial)`}>
        <circle className="la-clock-fading__fx-ink" cx="12" cy="12" r="7.5" strokeWidth={4} strokeLinecap="butt" pathLength={1} transform="matrix(0 -1 1 0 0 24)" />
      </g>
      <path className="la-clock-fading__hands" d="M12 6v6l4 2" />
      <path className="la-clock-fading__fx-hour" d="M12 12l4 2" />
      <path className="la-clock-fading__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default ClockFadingIcon
