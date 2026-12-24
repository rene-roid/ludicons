import { type SVGProps, useId } from 'react'

export interface CalendarPlus2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day gets fuller: the page and its plus are turned up over the rings, and on the fresh page the plus is pressed
// in and grows, its arms getting thicker and longer until they fill the whole page with ink around a white plus;
// then the ink runs out.
const css = `
.la-calendar-plus-2 .la-calendar-plus-2__fx-leaf, .la-calendar-plus-2 .la-calendar-plus-2__fx-big, .la-calendar-plus-2 .la-calendar-plus-2__fx-ink { opacity: 0; }
.la-calendar-plus-2 .la-calendar-plus-2__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-plus-2 .la-calendar-plus-2__plus { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-plus-2 .la-calendar-plus-2__fx-big { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-plus-2 .la-calendar-plus-2__hole { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-plus-2:hover .la-calendar-plus-2__page, .la-calendar-plus-2.la-on .la-calendar-plus-2__page { animation: la-calendar-plus-2-page 1.16s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__head, .la-calendar-plus-2.la-on .la-calendar-plus-2__head { animation: la-calendar-plus-2-head 1.16s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__fx-leaf, .la-calendar-plus-2.la-on .la-calendar-plus-2__fx-leaf { animation: la-calendar-plus-2-leaf 1.16s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__thud, .la-calendar-plus-2.la-on .la-calendar-plus-2__thud { animation: la-calendar-plus-2-thud 1.16s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__plus, .la-calendar-plus-2.la-on .la-calendar-plus-2__plus { animation: la-calendar-plus-2-plus 1.16s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__fx-big, .la-calendar-plus-2.la-on .la-calendar-plus-2__fx-big { animation: la-calendar-plus-2-big 1.16s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__fx-ink, .la-calendar-plus-2.la-on .la-calendar-plus-2__fx-ink { animation: la-calendar-plus-2-ink 1.16s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__hole, .la-calendar-plus-2.la-on .la-calendar-plus-2__hole { animation: la-calendar-plus-2-hole 1.16s both; }
@keyframes la-calendar-plus-2-page {
  0%, 31.03% { transform: none; animation-timing-function: ease-out; }
  34.91% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  48.28%, 100% { transform: none; }
}
@keyframes la-calendar-plus-2-head {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  13.02% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.72% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  27.07% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31.03%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-plus-2-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  13.02% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  31.03% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  31.9% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-plus-2-thud {
  0%, 52.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.47% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.97%, 100% { transform: none; }
}
@keyframes la-calendar-plus-2-plus {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.24% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  18.53% { opacity: 1; transform: translateY(-1.9px) skewY(-9deg); animation-timing-function: steps(1, end); }
  18.88% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31.03% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  44.83% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  84.31%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-plus-2-big {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.52% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  56.9% { opacity: 1; transform: scale(6); animation-timing-function: steps(1, end); }
  57.07% { opacity: 0; transform: scale(6); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-plus-2-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  56.47%, 75.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  91.38% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  91.55% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-plus-2-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  51.72% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.48% { transform: none; animation-timing-function: steps(1, end); }
  84.31% { transform: scale(0); animation-timing-function: steps(1, end); }
  92.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-plus-2 .la-calendar-plus-2__page, .la-calendar-plus-2 .la-calendar-plus-2__head, .la-calendar-plus-2 .la-calendar-plus-2__fx-leaf, .la-calendar-plus-2 .la-calendar-plus-2__thud, .la-calendar-plus-2 .la-calendar-plus-2__plus, .la-calendar-plus-2 .la-calendar-plus-2__fx-big, .la-calendar-plus-2 .la-calendar-plus-2__fx-ink, .la-calendar-plus-2 .la-calendar-plus-2__hole { animation: none !important; } }
`

export function CalendarPlus2Icon({ size = 24, animate, className, ...props }: CalendarPlus2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-calendar-plus-2-day-${uid}`
  const cutId = `la-calendar-plus-2-cut-${uid}`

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
      className={`la-calendar-plus-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={dayId}>
          <path d="M3.5 9.5h17v11h-17z" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-plus-2__hole" stroke="#000" d="M10 15h4M12 13v4" />
        </mask>
      </defs>
      <g className="la-calendar-plus-2__thud">
        <g className="la-calendar-plus-2__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path className="la-calendar-plus-2__head" d="M3 9h18" />
          <path className="la-calendar-plus-2__fx-leaf" d="M3.5 21h17" />
          <g clipPath={`url(#${dayId})`}>
            <g className="la-calendar-plus-2__plus">
              <path d="M10 15h4" />
              <path d="M12 13v4" />
            </g>
            <g mask={`url(#${cutId})`}>
              <path className="la-calendar-plus-2__fx-big" d="M10 15h4M12 13v4" />
              <path className="la-calendar-plus-2__fx-ink" fill="currentColor" stroke="none" d="M3 9h18v12H3z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CalendarPlus2Icon
