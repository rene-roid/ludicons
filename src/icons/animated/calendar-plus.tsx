import { type SVGProps, useId } from 'react'

export interface CalendarPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An event is added: the plus makes a quarter turn and the event is written on the page, two lines of it; then the
// page is turned up over the rings with it and a free one lies there.
const css = `
.la-calendar-plus .la-calendar-plus__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-plus .la-calendar-plus__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-plus .la-calendar-plus__old-page { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-plus .la-calendar-plus__plus { transform-box: view-box; transform-origin: 19px 18px; }
.la-calendar-plus .la-calendar-plus__fx-line-a, .la-calendar-plus .la-calendar-plus__fx-line-b { opacity: 0; }
.la-calendar-plus:hover .la-calendar-plus__page, .la-calendar-plus.la-on .la-calendar-plus__page { animation: la-calendar-plus-page 1s both; }
.la-calendar-plus:hover .la-calendar-plus__head, .la-calendar-plus.la-on .la-calendar-plus__head { animation: la-calendar-plus-head 1s both; }
.la-calendar-plus:hover .la-calendar-plus__fx-leaf, .la-calendar-plus.la-on .la-calendar-plus__fx-leaf { animation: la-calendar-plus-fx-leaf 1s both; }
.la-calendar-plus:hover .la-calendar-plus__old-page, .la-calendar-plus.la-on .la-calendar-plus__old-page { animation: la-calendar-plus-old-page 1s both; }
.la-calendar-plus:hover .la-calendar-plus__plus, .la-calendar-plus.la-on .la-calendar-plus__plus { animation: la-calendar-plus-plus 1s both; }
.la-calendar-plus:hover .la-calendar-plus__fx-line-a, .la-calendar-plus.la-on .la-calendar-plus__fx-line-a { animation: la-calendar-plus-fx-line-a 1s both; }
.la-calendar-plus:hover .la-calendar-plus__fx-line-b, .la-calendar-plus.la-on .la-calendar-plus__fx-line-b { animation: la-calendar-plus-fx-line-b 1s both; }
@keyframes la-calendar-plus-page {
  0%, 78% { transform: none; animation-timing-function: ease-out; }
  83% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  101%, 100% { transform: none; }
}
@keyframes la-calendar-plus-head {
  0%, 44% { transform: none; animation-timing-function: ease-out; }
  56.24% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  78% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  78.1%, 100% { transform: none; }
}
@keyframes la-calendar-plus-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  56.24% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  78% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-plus-old-page {
  0%, 44% { transform: none; animation-timing-function: steps(1, end); }
  46% { transform: translateY(-6.4px) skewY(-9deg); animation-timing-function: ease-out; }
  56.24% { transform: translateY(-8.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  78% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  79%, 100% { transform: none; }
}
@keyframes la-calendar-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  31%, 100% { transform: none; }
}
@keyframes la-calendar-plus-fx-line-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  9% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-plus-fx-line-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37%, 78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-plus .la-calendar-plus__page, .la-calendar-plus .la-calendar-plus__head, .la-calendar-plus .la-calendar-plus__fx-leaf, .la-calendar-plus .la-calendar-plus__old-page, .la-calendar-plus .la-calendar-plus__plus, .la-calendar-plus .la-calendar-plus__fx-line-a, .la-calendar-plus .la-calendar-plus__fx-line-b { animation: none !important; } }
`

export function CalendarPlusIcon({ size = 24, animate, className, ...props }: CalendarPlusIconProps) {
  const id = `la-calendar-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-old`}>
          <path className="la-calendar-plus__old-page" d="M-6 -30h36v53H-6z" />
        </clipPath>
        <clipPath id={`${id}-beside`}>
          <path d="M0 0h24v12.8H13.8V24H0z" />
        </clipPath>
      </defs>
      <g className="la-calendar-plus__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3" />
        <path className="la-calendar-plus__head" d="M3 9h18" />
        <g clipPath={`url(#${id}-beside)`}>
          <path className="la-calendar-plus__fx-leaf" d="M3.5 21h17" />
        </g>
        <g clipPath={`url(#${id}-old)`}>
          <path className="la-calendar-plus__fx-line-a" pathLength={1} d="M7 13h7" />
          <path className="la-calendar-plus__fx-line-b" pathLength={1} d="M7 17h4" />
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
