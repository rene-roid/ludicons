import { type SVGProps, useId } from 'react'

export interface CalendarXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cancelled: the page and its X are turned up over the rings, the fresh page fills up with ink, and the X is
// slashed into it in white, one stroke and then the other, the calendar jolting down under each; then the ink runs
// out and the X is left.
const css = `
.la-calendar-x .la-calendar-x__fx-leaf, .la-calendar-x .la-calendar-x__fx-ink { opacity: 0; }
.la-calendar-x .la-calendar-x__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-x .la-calendar-x__mark { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-x:hover .la-calendar-x__thud, .la-calendar-x.la-on .la-calendar-x__thud { animation: la-calendar-x-thud 1.18s both; }
.la-calendar-x:hover .la-calendar-x__page, .la-calendar-x.la-on .la-calendar-x__page { animation: la-calendar-x-page 1.18s both; }
.la-calendar-x:hover .la-calendar-x__head, .la-calendar-x.la-on .la-calendar-x__head { animation: la-calendar-x-head 1.18s both; }
.la-calendar-x:hover .la-calendar-x__fx-leaf, .la-calendar-x.la-on .la-calendar-x__fx-leaf { animation: la-calendar-x-leaf 1.18s both; }
.la-calendar-x:hover .la-calendar-x__mark, .la-calendar-x.la-on .la-calendar-x__mark { animation: la-calendar-x-mark 1.18s both; }
.la-calendar-x:hover .la-calendar-x__fx-ink, .la-calendar-x.la-on .la-calendar-x__fx-ink { animation: la-calendar-x-ink 1.18s both; }
.la-calendar-x:hover .la-calendar-x__stroke-a, .la-calendar-x.la-on .la-calendar-x__stroke-a { animation: la-calendar-x-stroke-a 1.18s both; }
.la-calendar-x:hover .la-calendar-x__stroke-b, .la-calendar-x.la-on .la-calendar-x__stroke-b { animation: la-calendar-x-stroke-b 1.18s both; }
@keyframes la-calendar-x-thud {
  0%, 49.15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.54% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.47%, 60.59% { transform: translateY(0.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.98% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.27%, 100% { transform: none; }
}
@keyframes la-calendar-x-page {
  0%, 30.51% { transform: none; animation-timing-function: ease-out; }
  34.32% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  47.46%, 100% { transform: none; }
}
@keyframes la-calendar-x-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.27% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  26.61% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.51%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-x-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.46% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30.51% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  31.36% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-x-mark {
  0% { opacity: 1; transform: translateY(0px) skewY(0deg); animation-timing-function: ease-out; }
  12.03% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  17.71% { opacity: 1; transform: translateY(-1.8px) skewY(-9deg); animation-timing-function: steps(1, end); }
  18.05% { opacity: 0; transform: translateY(0px) skewY(0deg); animation-timing-function: steps(1, end); }
  88.98%, 100% { opacity: 1; transform: translateY(0px) skewY(0deg); }
}
@keyframes la-calendar-x-ink {
  0% { opacity: 0; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  33.9% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.37%, 78.81% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  94.07% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  94.24% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-x-stroke-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  44.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.42%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-x-stroke-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  55.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.44%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x .la-calendar-x__thud, .la-calendar-x .la-calendar-x__page, .la-calendar-x .la-calendar-x__head, .la-calendar-x .la-calendar-x__fx-leaf, .la-calendar-x .la-calendar-x__mark, .la-calendar-x .la-calendar-x__fx-ink, .la-calendar-x .la-calendar-x__stroke-a, .la-calendar-x .la-calendar-x__stroke-b { animation: none !important; } }
`

export function CalendarXIcon({ size = 24, animate, className, ...props }: CalendarXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-calendar-x-day-${uid}`
  const cutId = `la-calendar-x-cut-${uid}`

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
      className={`la-calendar-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={dayId}>
          <path d="M3.5 9.5h17v11h-17z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-x__stroke-a" pathLength={1} stroke="#000" d="m14 13-4 4" />
          <path className="la-calendar-x__stroke-b" pathLength={1} stroke="#000" d="m10 13 4 4" />
        </mask>
      </defs>
      <g className="la-calendar-x__thud">
        <g className="la-calendar-x__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path className="la-calendar-x__head" d="M3 9h18" />
          <path className="la-calendar-x__fx-leaf" d="M3.5 21h17" />
          <g clipPath={`url(#${dayId})`}>
            <g className="la-calendar-x__mark">
              <path d="m14 13-4 4" />
              <path d="m10 13 4 4" />
            </g>
            <g mask={`url(#${cutId})`}>
              <path className="la-calendar-x__fx-ink" fill="currentColor" stroke="none" d="M3 9h18v12H3z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CalendarXIcon
