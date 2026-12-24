import { type SVGProps, useId } from 'react'

export interface CalendarMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plans cancelled: the page is turned up over the rings and the next one is booked up, with two plans on it; the
// minus shoots in and knocks the lower one off the page, hops up, knocks the upper one off as well, and goes home
// from a day off.
const css = `
.la-calendar-minus .la-calendar-minus__fx-leaf, .la-calendar-minus .la-calendar-minus__fx-bar-1, .la-calendar-minus .la-calendar-minus__fx-bar-2 { opacity: 0; }
.la-calendar-minus .la-calendar-minus__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-minus:hover .la-calendar-minus__page, .la-calendar-minus.la-on .la-calendar-minus__page { animation: la-calendar-minus-page 1.2s both; }
.la-calendar-minus:hover .la-calendar-minus__head, .la-calendar-minus.la-on .la-calendar-minus__head { animation: la-calendar-minus-head 1.2s both; }
.la-calendar-minus:hover .la-calendar-minus__fx-leaf, .la-calendar-minus.la-on .la-calendar-minus__fx-leaf { animation: la-calendar-minus-leaf 1.2s both; }
.la-calendar-minus:hover .la-calendar-minus__minus, .la-calendar-minus.la-on .la-calendar-minus__minus { animation: la-calendar-minus-minus 1.2s both; }
.la-calendar-minus:hover .la-calendar-minus__fx-bar-2, .la-calendar-minus.la-on .la-calendar-minus__fx-bar-2 { animation: la-calendar-minus-bar-2 1.2s both; }
.la-calendar-minus:hover .la-calendar-minus__fx-bar-1, .la-calendar-minus.la-on .la-calendar-minus__fx-bar-1 { animation: la-calendar-minus-bar-1 1.2s both; }
@keyframes la-calendar-minus-page {
  0%, 30% { transform: none; animation-timing-function: ease-out; }
  33.75% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  46.67%, 100% { transform: none; }
}
@keyframes la-calendar-minus-head {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.58% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  25.83% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  26.17% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-minus-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.42% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.58% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  30.83% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-minus-minus {
  0%, 27.5% { transform: none; animation-timing-function: ease-out; }
  35% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.33%, 46.25% { transform: translate(-7.6px, -1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.5% { transform: translate(-1.2px, -5.1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.83%, 71.67% { transform: translate(-9.2px, -5.1px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-calendar-minus-bar-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12.5%, 38.58% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  43.58%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; }
}
@keyframes la-calendar-minus-bar-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24.17%, 57.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  65.67%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-minus .la-calendar-minus__page, .la-calendar-minus .la-calendar-minus__head, .la-calendar-minus .la-calendar-minus__fx-leaf, .la-calendar-minus .la-calendar-minus__minus, .la-calendar-minus .la-calendar-minus__fx-bar-2, .la-calendar-minus .la-calendar-minus__fx-bar-1 { animation: none !important; } }
`

export function CalendarMinusIcon({ size = 24, animate, className, ...props }: CalendarMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const besideId = `la-calendar-minus-beside-${uid}`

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
      className={`la-calendar-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={besideId}>
          <path d="M0 0h24v14H13.5V24H0z" />
        </clipPath>
      </defs>
      <g className="la-calendar-minus__page">
        <path d="M16 2v3" />
        <path d="M21 14V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3" />
        <path className="la-calendar-minus__head" d="M3 9h18" />
        <path d="M8 2v3" />
        <g clipPath={`url(#${besideId})`}>
          <path className="la-calendar-minus__fx-leaf" d="M3.5 21h17" />
        </g>
        <path className="la-calendar-minus__fx-bar-1" pathLength={1} strokeWidth="2.6" d="M6.6 12.9h5.8" />
        <path className="la-calendar-minus__fx-bar-2" pathLength={1} strokeWidth="2.6" d="M6.6 17h3.8" />
      </g>
      <path className="la-calendar-minus__minus" d="M16 18h6" />
    </svg>
  )
}

export default CalendarMinusIcon
