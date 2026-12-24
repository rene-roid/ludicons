import { type SVGProps, useId } from 'react'

export interface CalendarCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day to remember: the page and its tick are turned up over the rings, the fresh page fills up with ink, and the
// tick is flicked into it in white with one stroke, the calendar dipping under it; then the ink runs out and the
// tick is left.
const css = `
.la-calendar-check .la-calendar-check__fx-leaf, .la-calendar-check .la-calendar-check__fx-ink { opacity: 0; }
.la-calendar-check .la-calendar-check__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-check .la-calendar-check__tick { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-check:hover .la-calendar-check__thud, .la-calendar-check.la-on .la-calendar-check__thud { animation: la-calendar-check-thud 1.15s both; }
.la-calendar-check:hover .la-calendar-check__page, .la-calendar-check.la-on .la-calendar-check__page { animation: la-calendar-check-page 1.15s both; }
.la-calendar-check:hover .la-calendar-check__head, .la-calendar-check.la-on .la-calendar-check__head { animation: la-calendar-check-head 1.15s both; }
.la-calendar-check:hover .la-calendar-check__fx-leaf, .la-calendar-check.la-on .la-calendar-check__fx-leaf { animation: la-calendar-check-leaf 1.15s both; }
.la-calendar-check:hover .la-calendar-check__tick, .la-calendar-check.la-on .la-calendar-check__tick { animation: la-calendar-check-tick 1.15s both; }
.la-calendar-check:hover .la-calendar-check__fx-ink, .la-calendar-check.la-on .la-calendar-check__fx-ink { animation: la-calendar-check-ink 1.15s both; }
.la-calendar-check:hover .la-calendar-check__stroke, .la-calendar-check.la-on .la-calendar-check__stroke { animation: la-calendar-check-stroke 1.15s both; }
@keyframes la-calendar-check-thud {
  0%, 56.96% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.87% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.48%, 100% { transform: none; }
}
@keyframes la-calendar-check-page {
  0%, 31.3% { transform: none; animation-timing-function: ease-out; }
  35.22% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  51.3%, 100% { transform: none; }
}
@keyframes la-calendar-check-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  13.13% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.96% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  27.3% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31.3%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-check-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.52% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  13.13% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  31.3% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  32.17%, 100% { opacity: 0; transform: translateY(-12px) skewY(0deg); }
}
@keyframes la-calendar-check-tick {
  0% { opacity: 1; transform: translateY(0px) skewY(0deg); animation-timing-function: ease-out; }
  12.35% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  18.17% { opacity: 1; transform: translateY(-1.8px) skewY(-9deg); animation-timing-function: steps(1, end); }
  18.52% { opacity: 0; transform: translateY(0px) skewY(0deg); animation-timing-function: steps(1, end); }
  89.13%, 100% { opacity: 1; transform: translateY(0px) skewY(0deg); }
}
@keyframes la-calendar-check-ink {
  0% { opacity: 0; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.48%, 78.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  94.35% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  94.52%, 100% { opacity: 0; transform: translateY(11px); }
}
@keyframes la-calendar-check-stroke {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: steps(1, end); }
  46.96%, 49.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.39%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check .la-calendar-check__thud, .la-calendar-check .la-calendar-check__page, .la-calendar-check .la-calendar-check__head, .la-calendar-check .la-calendar-check__fx-leaf, .la-calendar-check .la-calendar-check__tick, .la-calendar-check .la-calendar-check__fx-ink, .la-calendar-check .la-calendar-check__stroke { animation: none !important; } }
`

export function CalendarCheckIcon({ size = 24, animate, className, ...props }: CalendarCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-calendar-check-day-${uid}`
  const cutId = `la-calendar-check-cut-${uid}`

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
      className={`la-calendar-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={dayId}>
          <path d="M3.5 9.5h17v11h-17z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-check__stroke" pathLength={1} stroke="#000" d="m9 15 2 2 4-4" />
        </mask>
      </defs>
      <g className="la-calendar-check__thud">
        <g className="la-calendar-check__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path className="la-calendar-check__head" d="M3 9h18" />
          <path className="la-calendar-check__fx-leaf" d="M3.5 21h17" />
          <g clipPath={`url(#${dayId})`}>
            <path className="la-calendar-check__tick" d="m9 15 2 2 4-4" />
            <g mask={`url(#${cutId})`}>
              <path className="la-calendar-check__fx-ink" fill="currentColor" stroke="none" d="M3 9h18v12H3z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CalendarCheckIcon
