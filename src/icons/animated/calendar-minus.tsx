import { type SVGProps, useId } from 'react'

export interface CalendarMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An event is taken off: the page is turned up over the rings to a day with an event on it, the minus draws back and
// is struck again, and the two lines of the event run off the page.
const css = `
.la-calendar-minus .la-calendar-minus__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-minus .la-calendar-minus__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-minus .la-calendar-minus__new-page { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-minus .la-calendar-minus__fx-line-a, .la-calendar-minus .la-calendar-minus__fx-line-b { opacity: 0; }
.la-calendar-minus:hover .la-calendar-minus__page, .la-calendar-minus.la-on .la-calendar-minus__page { animation: la-calendar-minus-page 0.95s both; }
.la-calendar-minus:hover .la-calendar-minus__head, .la-calendar-minus.la-on .la-calendar-minus__head { animation: la-calendar-minus-head 0.95s both; }
.la-calendar-minus:hover .la-calendar-minus__fx-leaf, .la-calendar-minus.la-on .la-calendar-minus__fx-leaf { animation: la-calendar-minus-fx-leaf 0.95s both; }
.la-calendar-minus:hover .la-calendar-minus__new-page, .la-calendar-minus.la-on .la-calendar-minus__new-page { animation: la-calendar-minus-new-page 0.95s both; }
.la-calendar-minus:hover .la-calendar-minus__minus, .la-calendar-minus.la-on .la-calendar-minus__minus { animation: la-calendar-minus-minus 0.95s both; }
.la-calendar-minus:hover .la-calendar-minus__fx-line-a, .la-calendar-minus.la-on .la-calendar-minus__fx-line-a { animation: la-calendar-minus-fx-line-a 0.95s both; }
.la-calendar-minus:hover .la-calendar-minus__fx-line-b, .la-calendar-minus.la-on .la-calendar-minus__fx-line-b { animation: la-calendar-minus-fx-line-b 0.95s both; }
@keyframes la-calendar-minus-page {
  0%, 35.79% { transform: none; animation-timing-function: ease-out; }
  41.05% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  60%, 100% { transform: none; }
}
@keyframes la-calendar-minus-head {
  0% { transform: none; animation-timing-function: ease-out; }
  12.88% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  35.79% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  35.89%, 100% { transform: none; }
}
@keyframes la-calendar-minus-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.88% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  35.79% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  36.84%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-minus-new-page {
  0% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  2.11% { transform: translateY(8.6px) skewY(-9deg); animation-timing-function: ease-out; }
  12.88% { transform: translateY(6.8px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  35.79% { transform: none; animation-timing-function: steps(1, end); }
  36.84%, 100% { transform: none; }
}
@keyframes la-calendar-minus-minus {
  0%, 31.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.7; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  55.79%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-minus-fx-line-a {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55.79% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.89% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.32%, 100% { opacity: 1; stroke-width: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@keyframes la-calendar-minus-fx-line-b {
  0% { opacity: 0; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52.63% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.42% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.84%, 100% { opacity: 1; stroke-width: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-minus .la-calendar-minus__page, .la-calendar-minus .la-calendar-minus__head, .la-calendar-minus .la-calendar-minus__fx-leaf, .la-calendar-minus .la-calendar-minus__new-page, .la-calendar-minus .la-calendar-minus__minus, .la-calendar-minus .la-calendar-minus__fx-line-a, .la-calendar-minus .la-calendar-minus__fx-line-b { animation: none !important; } }
`

export function CalendarMinusIcon({ size = 24, animate, className, ...props }: CalendarMinusIconProps) {
  const id = `la-calendar-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-new`}>
          <path className="la-calendar-minus__new-page" d="M-6 9h36v40H-6z" />
        </clipPath>
        <clipPath id={`${id}-beside`}>
          <path d="M0 0h24v14H13.5V24H0z" />
        </clipPath>
      </defs>
      <g className="la-calendar-minus__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 14V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3" />
        <path className="la-calendar-minus__head" d="M3 9h18" />
        <g clipPath={`url(#${id}-beside)`}>
          <path className="la-calendar-minus__fx-leaf" d="M3.5 21h17" />
        </g>
        <g clipPath={`url(#${id}-new)`}>
          <path className="la-calendar-minus__fx-line-a" pathLength={1} d="M7 13h7" />
          <path className="la-calendar-minus__fx-line-b" pathLength={1} d="M7 17h4" />
        </g>
      </g>
      <path className="la-calendar-minus__minus" pathLength={1} d="M16 18h6" />
    </svg>
  )
}

export default CalendarMinusIcon
