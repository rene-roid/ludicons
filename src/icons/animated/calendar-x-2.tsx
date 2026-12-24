import { type SVGProps, useId } from 'react'

export interface CalendarX2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Called off: the page is turned up over the rings and the day fills up with ink; the X is flicked, one stroke and
// then the other, and each stroke slashes the whole page from corner to corner; then the cuts open up until nothing
// is left of it.
const css = `
.la-calendar-x-2 .la-calendar-x-2__fx-leaf, .la-calendar-x-2 .la-calendar-x-2__fx-ink { opacity: 0; }
.la-calendar-x-2 .la-calendar-x-2__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-x-2:hover .la-calendar-x-2__page, .la-calendar-x-2.la-on .la-calendar-x-2__page { animation: la-calendar-x-2-page 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__head, .la-calendar-x-2.la-on .la-calendar-x-2__head { animation: la-calendar-x-2-head 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__fx-leaf, .la-calendar-x-2.la-on .la-calendar-x-2__fx-leaf { animation: la-calendar-x-2-leaf 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__thud, .la-calendar-x-2.la-on .la-calendar-x-2__thud { animation: la-calendar-x-2-thud 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__fx-ink, .la-calendar-x-2.la-on .la-calendar-x-2__fx-ink { animation: la-calendar-x-2-ink 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__cut-a, .la-calendar-x-2.la-on .la-calendar-x-2__cut-a { animation: la-calendar-x-2-cut-a 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__cut-b, .la-calendar-x-2.la-on .la-calendar-x-2__cut-b { animation: la-calendar-x-2-cut-b 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__a, .la-calendar-x-2.la-on .la-calendar-x-2__a { animation: la-calendar-x-2-a 1.18s both; }
.la-calendar-x-2:hover .la-calendar-x-2__b, .la-calendar-x-2.la-on .la-calendar-x-2__b { animation: la-calendar-x-2-b 1.18s both; }
@keyframes la-calendar-x-2-page {
  0%, 30.51% { transform: none; animation-timing-function: ease-out; }
  34.32% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  47.46%, 100% { transform: none; }
}
@keyframes la-calendar-x-2-head {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.27% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  26.61% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.51%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-x-2-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.46% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.8% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30.51% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  31.36% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-x-2-thud {
  0%, 50.85% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.24% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.59%, 62.71% { transform: translateY(0.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.1% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.97%, 100% { transform: none; }
}
@keyframes la-calendar-x-2-ink {
  0% { opacity: 0; transform: translateY(-13px); animation-timing-function: steps(1, end); }
  33.47% { opacity: 1; transform: translateY(-13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.37% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  91.53%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-x-2-cut-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.2px; animation-timing-function: steps(1, end); }
  44.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.54%, 72.03% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.2px; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  91.53%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 16px; }
}
@keyframes la-calendar-x-2-cut-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.2px; animation-timing-function: steps(1, end); }
  56.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.41%, 72.03% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.2px; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  91.53%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 16px; }
}
@keyframes la-calendar-x-2-a {
  0%, 28.81% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.53%, 44.92% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.69%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-x-2-b {
  0%, 40.68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.39%, 56.78% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.56%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x-2 .la-calendar-x-2__page, .la-calendar-x-2 .la-calendar-x-2__head, .la-calendar-x-2 .la-calendar-x-2__fx-leaf, .la-calendar-x-2 .la-calendar-x-2__thud, .la-calendar-x-2 .la-calendar-x-2__fx-ink, .la-calendar-x-2 .la-calendar-x-2__cut-a, .la-calendar-x-2 .la-calendar-x-2__cut-b, .la-calendar-x-2 .la-calendar-x-2__a, .la-calendar-x-2 .la-calendar-x-2__b { animation: none !important; } }
`

export function CalendarX2Icon({ size = 24, animate, className, ...props }: CalendarX2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const besideId = `la-calendar-x-2-beside-${uid}`
  const dayId = `la-calendar-x-2-day-${uid}`
  const slashId = `la-calendar-x-2-slash-${uid}`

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
      className={`la-calendar-x-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={besideId}>
          <path d="M0 0h24v13H13.5V24H0z" />
        </clipPath>
        <clipPath id={dayId}>
          <path d="M3 9h19v10a3 3 0 0 1-3 3H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={slashId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="#000" strokeWidth="5" d="M17 16h7v8h-7z" />
          <path className="la-calendar-x-2__cut-a" pathLength={1} stroke="#000" d="M3 21 21 9" />
          <path className="la-calendar-x-2__cut-b" pathLength={1} stroke="#000" d="m3 9 18 12" />
        </mask>
      </defs>
      <g className="la-calendar-x-2__thud">
        <g className="la-calendar-x-2__page">
          <path d="M16 2v3" />
          <path d="M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
          <path className="la-calendar-x-2__head" d="M3 9h18" />
          <path d="M8 2v3" />
          <g clipPath={`url(#${besideId})`}>
            <path className="la-calendar-x-2__fx-leaf" d="M3.5 21h17" />
          </g>
          <g clipPath={`url(#${dayId})`}>
            <g mask={`url(#${slashId})`}>
              <path className="la-calendar-x-2__fx-ink" fill="currentColor" stroke="none" d="M3 9h19v13H3z" />
            </g>
          </g>
        </g>
        <path className="la-calendar-x-2__a" pathLength={1} d="m17 21 5-5" />
        <path className="la-calendar-x-2__b" pathLength={1} d="m17 16 5 5" />
      </g>
    </svg>
  )
}

export default CalendarX2Icon
