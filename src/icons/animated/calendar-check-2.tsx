import { type SVGProps, useId } from 'react'

export interface CalendarCheck2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more day done: the page is turned up over the rings and the new day fills up with ink; the tick is flicked,
// and its flick writes a big white tick right across the page; then the ink runs down and away.
const css = `
.la-calendar-check-2 .la-calendar-check-2__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-check-2 .la-calendar-check-2__fx-leaf, .la-calendar-check-2 .la-calendar-check-2__fx-ink { opacity: 0; }
.la-calendar-check-2:hover .la-calendar-check-2__page, .la-calendar-check-2.la-on .la-calendar-check-2__page { animation: la-calendar-check-2-page 1.22s both; }
.la-calendar-check-2:hover .la-calendar-check-2__head, .la-calendar-check-2.la-on .la-calendar-check-2__head { animation: la-calendar-check-2-head 1.22s both; }
.la-calendar-check-2:hover .la-calendar-check-2__fx-leaf, .la-calendar-check-2.la-on .la-calendar-check-2__fx-leaf { animation: la-calendar-check-2-show-leaf 1.22s both; }
.la-calendar-check-2:hover .la-calendar-check-2__thud, .la-calendar-check-2.la-on .la-calendar-check-2__thud { animation: la-calendar-check-2-thud 1.22s both; }
.la-calendar-check-2:hover .la-calendar-check-2__level, .la-calendar-check-2.la-on .la-calendar-check-2__level { animation: la-calendar-check-2-level 1.22s both; }
.la-calendar-check-2:hover .la-calendar-check-2__fx-ink, .la-calendar-check-2.la-on .la-calendar-check-2__fx-ink { animation: la-calendar-check-2-show-ink 1.22s both; }
.la-calendar-check-2:hover .la-calendar-check-2__big, .la-calendar-check-2.la-on .la-calendar-check-2__big { animation: la-calendar-check-2-big 1.22s both; }
.la-calendar-check-2:hover .la-calendar-check-2__tick, .la-calendar-check-2.la-on .la-calendar-check-2__tick { animation: la-calendar-check-2-tick 1.22s both; }
@keyframes la-calendar-check-2-page {
  0% { transform: none; animation-timing-function: linear; }
  29.508% { transform: none; animation-timing-function: ease-out; }
  33.197% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  45.902%, 100% { transform: none; }
}
@keyframes la-calendar-check-2-head {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  2.459% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.467% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  25.18% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  25.451% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  29.508%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-check-2-show-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.459% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.467% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  29.508% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  30.328%, 100% { opacity: 0; transform: translateY(-12px) skewY(0deg); }
}
@keyframes la-calendar-check-2-thud {
  0% { transform: none; animation-timing-function: linear; }
  54.918% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.197% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.492%, 100% { transform: none; }
}
@keyframes la-calendar-check-2-level {
  0% { transform: translateY(-14px); animation-timing-function: linear; }
  32.377% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.984% { transform: none; animation-timing-function: linear; }
  72.951% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.344% { transform: translateY(14px); animation-timing-function: steps(1, end); }
  92.623%, 100% { transform: none; }
}
@keyframes la-calendar-check-2-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.377% { opacity: 1; animation-timing-function: steps(1, end); }
  89.344%, 100% { opacity: 0; }
}
@keyframes la-calendar-check-2-big {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  47.951% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  57.377%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-calendar-check-2-tick {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  27.049% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.344% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  49.18% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.557%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check-2 .la-calendar-check-2__page, .la-calendar-check-2 .la-calendar-check-2__head, .la-calendar-check-2 .la-calendar-check-2__fx-leaf, .la-calendar-check-2 .la-calendar-check-2__thud, .la-calendar-check-2 .la-calendar-check-2__level, .la-calendar-check-2 .la-calendar-check-2__fx-ink, .la-calendar-check-2 .la-calendar-check-2__big, .la-calendar-check-2 .la-calendar-check-2__tick { animation: none !important; } }
`

export function CalendarCheck2Icon({ size = 24, animate, className, ...props }: CalendarCheck2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-calendar-check-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-calendar-check-2-beside-${uid}`}>
          <path d="M0 0h24v14H13.5V24H0z" />
        </clipPath>
        <clipPath id={`la-calendar-check-2-day-${uid}`}>
          <path d="M3 9h19v10a3 3 0 0 1-3 3H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <clipPath id={`la-calendar-check-2-level-${uid}`}>
          <path className="la-calendar-check-2__level" d="M0 9h24v14H0z" />
        </clipPath>
        <mask id={`la-calendar-check-2-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="5.2" d="m16 19 2 2 4-4" />
          <path className="la-calendar-check-2__big" pathLength={1} stroke="#000" strokeWidth="2.2" d="m6.7 15 3.1 3.1 6.2-6.2" />
        </mask>
      </defs>
      <g className="la-calendar-check-2__thud">
        <g className="la-calendar-check-2__page">
          <path d="M5 3a2 2 0 0 0-2 2" />
          <path d="M19 3H5" />
          <path d="M21 5a2 2 0 0 0-2-2" />
          <path d="M21 13V5" />
          <path d="M3 5v14" />
          <path d="M3 19a2 2 0 0 0 2 2" />
          <path d="M5 21h7.5" />
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <path className="la-calendar-check-2__head" d="M3 9h18" />
          <g clipPath={`url(#la-calendar-check-2-beside-${uid})`}>
            <path className="la-calendar-check-2__fx-leaf" d="M3.5 21h17" />
          </g>
          <g mask={`url(#la-calendar-check-2-cut-${uid})`}>
            <g clipPath={`url(#la-calendar-check-2-level-${uid})`}>
              <path className="la-calendar-check-2__fx-ink" clipPath={`url(#la-calendar-check-2-day-${uid})`} fill="currentColor" stroke="none" d="M3 9h19v13H3z" />
            </g>
          </g>
        </g>
        <path className="la-calendar-check-2__tick" pathLength={1} d="m16 19 2 2 4-4" />
      </g>
    </svg>
  )
}

export default CalendarCheck2Icon
