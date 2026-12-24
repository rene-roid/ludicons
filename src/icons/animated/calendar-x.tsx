import { type SVGProps, useId } from 'react'

export interface CalendarXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day crossed out: the page and its X are turned up over the rings, and the X is drawn on the fresh page, one stroke
// and then the other.
const css = `
.la-calendar-x .la-calendar-x__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-x .la-calendar-x__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-x .la-calendar-x__old-page { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-x .la-calendar-x__fx-old { opacity: 0; }
.la-calendar-x:hover .la-calendar-x__page, .la-calendar-x.la-on .la-calendar-x__page { animation: la-calendar-x-page 0.8s both; }
.la-calendar-x:hover .la-calendar-x__head, .la-calendar-x.la-on .la-calendar-x__head { animation: la-calendar-x-head 0.8s both; }
.la-calendar-x:hover .la-calendar-x__fx-leaf, .la-calendar-x.la-on .la-calendar-x__fx-leaf { animation: la-calendar-x-fx-leaf 0.8s both; }
.la-calendar-x:hover .la-calendar-x__old-page, .la-calendar-x.la-on .la-calendar-x__old-page { animation: la-calendar-x-old-page 0.8s both; }
.la-calendar-x:hover .la-calendar-x__fx-old, .la-calendar-x.la-on .la-calendar-x__fx-old { animation: la-calendar-x-fx-old 0.8s both; }
.la-calendar-x:hover .la-calendar-x__mark-a, .la-calendar-x.la-on .la-calendar-x__mark-a { animation: la-calendar-x-mark-a 0.8s both; }
.la-calendar-x:hover .la-calendar-x__mark-b, .la-calendar-x.la-on .la-calendar-x__mark-b { animation: la-calendar-x-mark-b 0.8s both; }
@keyframes la-calendar-x-page {
  0%, 45% { transform: none; animation-timing-function: ease-out; }
  51.25% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  73.75%, 100% { transform: none; }
}
@keyframes la-calendar-x-head {
  0% { transform: none; animation-timing-function: ease-out; }
  16.2% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  45.13%, 100% { transform: none; }
}
@keyframes la-calendar-x-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  16.2% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  46.25%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-x-old-page {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.5% { transform: translateY(-6.4px) skewY(-9deg); animation-timing-function: ease-out; }
  16.2% { transform: translateY(-8.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  46.25%, 100% { transform: none; }
}
@keyframes la-calendar-x-fx-old {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; }
}
@keyframes la-calendar-x-mark-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  51.25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-x-mark-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  68.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.75%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x .la-calendar-x__page, .la-calendar-x .la-calendar-x__head, .la-calendar-x .la-calendar-x__fx-leaf, .la-calendar-x .la-calendar-x__old-page, .la-calendar-x .la-calendar-x__fx-old, .la-calendar-x .la-calendar-x__mark-a, .la-calendar-x .la-calendar-x__mark-b { animation: none !important; } }
`

export function CalendarXIcon({ size = 24, animate, className, ...props }: CalendarXIconProps) {
  const id = `la-calendar-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-old`}>
          <path className="la-calendar-x__old-page" d="M-6 -30h36v53H-6z" />
        </clipPath>
      </defs>
      <g className="la-calendar-x__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path className="la-calendar-x__head" d="M3 9h18" />
        <path className="la-calendar-x__fx-leaf" d="M3.5 21h17" />
        <g clipPath={`url(#${id}-old)`}>
          <g className="la-calendar-x__fx-old">
            <path className="la-calendar-x__fx-old-a" d="m14 13-4 4" />
            <path className="la-calendar-x__fx-old-b" d="m10 13 4 4" />
          </g>
        </g>
        <path className="la-calendar-x__mark-a" pathLength={1} d="m14 13-4 4" />
        <path className="la-calendar-x__mark-b" pathLength={1} d="m10 13 4 4" />
      </g>
    </svg>
  )
}

export default CalendarXIcon
