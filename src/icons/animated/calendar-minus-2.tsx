import { type SVGProps, useId } from 'react'

export interface CalendarMinus2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day off: the page and its minus are turned up over the rings and the fresh page fills up with ink; the minus is
// cut into it in white, runs on from side to side, and the two halves it leaves are pushed off the page, up and
// down.
const css = `
.la-calendar-minus-2 .la-calendar-minus-2__fx-leaf, .la-calendar-minus-2 .la-calendar-minus-2__fx-ink { opacity: 0; }
.la-calendar-minus-2 .la-calendar-minus-2__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-minus-2 .la-calendar-minus-2__mark { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-minus-2 .la-calendar-minus-2__wide { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-minus-2:hover .la-calendar-minus-2__page, .la-calendar-minus-2.la-on .la-calendar-minus-2__page { animation: la-calendar-minus-2-page 1.18s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__head, .la-calendar-minus-2.la-on .la-calendar-minus-2__head { animation: la-calendar-minus-2-head 1.18s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__fx-leaf, .la-calendar-minus-2.la-on .la-calendar-minus-2__fx-leaf { animation: la-calendar-minus-2-leaf 1.18s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__thud, .la-calendar-minus-2.la-on .la-calendar-minus-2__thud { animation: la-calendar-minus-2-thud 1.18s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__mark, .la-calendar-minus-2.la-on .la-calendar-minus-2__mark { animation: la-calendar-minus-2-mark 1.18s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__fx-ink, .la-calendar-minus-2.la-on .la-calendar-minus-2__fx-ink { animation: la-calendar-minus-2-ink 1.18s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__cut, .la-calendar-minus-2.la-on .la-calendar-minus-2__cut { animation: la-calendar-minus-2-cut 1.18s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__wide, .la-calendar-minus-2.la-on .la-calendar-minus-2__wide { animation: la-calendar-minus-2-wide 1.18s both; }
@keyframes la-calendar-minus-2-page {
  0%, 30.51% { transform: none; animation-timing-function: ease-out; }
  34.32% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  47.46%, 100% { transform: none; }
}
@keyframes la-calendar-minus-2-head {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.27% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  26.61% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.51%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-minus-2-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.46% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30.51% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  31.36% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-minus-2-thud {
  0%, 48.73% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.54% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.83%, 100% { transform: none; }
}
@keyframes la-calendar-minus-2-mark {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.03% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  18.22% { opacity: 1; transform: translateY(-1.9px) skewY(-9deg); animation-timing-function: steps(1, end); }
  18.56% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  67.8%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-minus-2-ink {
  0% { opacity: 0; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  33.9% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.37% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  88.98%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-minus-2-cut {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; stroke-width: 2px; animation-timing-function: steps(1, end); }
  44.49% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-calendar-minus-2-wide {
  0% { transform: scale(0, .16); animation-timing-function: linear; }
  58.47% { transform: scale(.1, .16); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  66.95% { transform: scale(1, .16); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.14%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-minus-2 .la-calendar-minus-2__page, .la-calendar-minus-2 .la-calendar-minus-2__head, .la-calendar-minus-2 .la-calendar-minus-2__fx-leaf, .la-calendar-minus-2 .la-calendar-minus-2__thud, .la-calendar-minus-2 .la-calendar-minus-2__mark, .la-calendar-minus-2 .la-calendar-minus-2__fx-ink, .la-calendar-minus-2 .la-calendar-minus-2__cut, .la-calendar-minus-2 .la-calendar-minus-2__wide { animation: none !important; } }
`

export function CalendarMinus2Icon({ size = 24, animate, className, ...props }: CalendarMinus2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-calendar-minus-2-day-${uid}`
  const splitId = `la-calendar-minus-2-split-${uid}`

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
      className={`la-calendar-minus-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={dayId}>
          <path d="M3.5 9.5h17v11h-17z" />
        </clipPath>
        <mask id={splitId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-minus-2__cut" pathLength={1} stroke="#000" d="M10 15h4" />
          <path className="la-calendar-minus-2__wide" fill="#000" stroke="none" d="M2 8.5h20v13H2z" />
        </mask>
      </defs>
      <g className="la-calendar-minus-2__thud">
        <g className="la-calendar-minus-2__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path className="la-calendar-minus-2__head" d="M3 9h18" />
          <path className="la-calendar-minus-2__fx-leaf" d="M3.5 21h17" />
          <g clipPath={`url(#${dayId})`}>
            <path className="la-calendar-minus-2__mark" d="M10 15h4" />
            <g mask={`url(#${splitId})`}>
              <path className="la-calendar-minus-2__fx-ink" fill="currentColor" stroke="none" d="M3 9h18v12H3z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CalendarMinus2Icon
