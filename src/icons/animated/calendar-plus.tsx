import { type SVGProps, useId } from 'react'

export interface CalendarPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plans made: the plus is pressed and shoots a plan out across the page, pressed again it shoots out another below
// it; the page is booked, so it is turned up over the rings with its plans, and a free one lies there.
const css = `
.la-calendar-plus .la-calendar-plus__fx-leaf, .la-calendar-plus .la-calendar-plus__fx-plans { opacity: 0; }
.la-calendar-plus .la-calendar-plus__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-plus .la-calendar-plus__plus { transform-box: view-box; transform-origin: 19px 18px; }
.la-calendar-plus .la-calendar-plus__fx-plans { transform-box: view-box; transform-origin: 12px 15px; }
.la-calendar-plus:hover .la-calendar-plus__page, .la-calendar-plus.la-on .la-calendar-plus__page { animation: la-calendar-plus-page 1.17s both; }
.la-calendar-plus:hover .la-calendar-plus__head, .la-calendar-plus.la-on .la-calendar-plus__head { animation: la-calendar-plus-head 1.17s both; }
.la-calendar-plus:hover .la-calendar-plus__fx-leaf, .la-calendar-plus.la-on .la-calendar-plus__fx-leaf { animation: la-calendar-plus-leaf 1.17s both; }
.la-calendar-plus:hover .la-calendar-plus__plus, .la-calendar-plus.la-on .la-calendar-plus__plus { animation: la-calendar-plus-plus 1.17s both; }
.la-calendar-plus:hover .la-calendar-plus__fx-plans, .la-calendar-plus.la-on .la-calendar-plus__fx-plans { animation: la-calendar-plus-plans 1.17s both; }
.la-calendar-plus:hover .la-calendar-plus__bar-1, .la-calendar-plus.la-on .la-calendar-plus__bar-1 { animation: la-calendar-plus-bar-1 1.17s both; }
.la-calendar-plus:hover .la-calendar-plus__bar-2, .la-calendar-plus.la-on .la-calendar-plus__bar-2 { animation: la-calendar-plus-bar-2 1.17s both; }
@keyframes la-calendar-plus-page {
  0%, 79.49% { transform: none; animation-timing-function: ease-out; }
  83.33% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  96.58%, 100% { transform: none; }
}
@keyframes la-calendar-plus-head {
  0%, 48.72% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  61.62% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  75.21% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  75.56% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  79.49%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-plus-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  51.2% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  61.62% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  79.49% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  80.34% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.69% { transform: scale(.66); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.68% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.79% { transform: scale(.66); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.77% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.88%, 100% { transform: none; }
}
@keyframes la-calendar-plus-plans {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.85%, 48.72% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  60.85% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  67.09% { opacity: 1; transform: translateY(-1.9px) skewY(-9deg); animation-timing-function: steps(1, end); }
  67.44%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-plus-bar-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  9.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  25.64%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-plus-bar-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  26.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  41.03%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-plus .la-calendar-plus__page, .la-calendar-plus .la-calendar-plus__head, .la-calendar-plus .la-calendar-plus__fx-leaf, .la-calendar-plus .la-calendar-plus__plus, .la-calendar-plus .la-calendar-plus__fx-plans, .la-calendar-plus .la-calendar-plus__bar-1, .la-calendar-plus .la-calendar-plus__bar-2 { animation: none !important; } }
`

export function CalendarPlusIcon({ size = 24, animate, className, ...props }: CalendarPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const besideId = `la-calendar-plus-beside-${uid}`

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
      className={`la-calendar-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={besideId}>
          <path d="M0 0h24v14H13.5V24H0z" />
        </clipPath>
      </defs>
      <g className="la-calendar-plus__page">
        <path d="M16 2v3" />
        <path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3" />
        <path className="la-calendar-plus__head" d="M3 9h18" />
        <path d="M8 2v3" />
        <g clipPath={`url(#${besideId})`}>
          <path className="la-calendar-plus__fx-leaf" d="M3.5 21h17" />
        </g>
        <g className="la-calendar-plus__fx-plans">
          <path className="la-calendar-plus__fx-plans-in la-calendar-plus__bar-1" pathLength={1} strokeWidth="2.6" d="M15.6 12.9h-9" />
          <path className="la-calendar-plus__fx-plans-in la-calendar-plus__bar-2" pathLength={1} strokeWidth="2.6" d="M11.6 17h-5" />
        </g>
      </g>
      <g className="la-calendar-plus__plus">
        <path d="M16 18h6" />
        <path d="M19 15v6" />
      </g>
    </svg>
  )
}

export default CalendarPlusIcon
