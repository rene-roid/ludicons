import { type SVGProps, useId } from 'react'

export interface CalendarX2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crossed out: the page is turned up over the rings while the X draws back into its ends, and on the fresh page it is
// struck again, one stroke and then the other.
const css = `
.la-calendar-x-2 .la-calendar-x-2__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-x-2 .la-calendar-x-2__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-x-2:hover .la-calendar-x-2__page, .la-calendar-x-2.la-on .la-calendar-x-2__page { animation: la-calendar-x-2-page 0.8s both; }
.la-calendar-x-2:hover .la-calendar-x-2__head, .la-calendar-x-2.la-on .la-calendar-x-2__head { animation: la-calendar-x-2-head 0.8s both; }
.la-calendar-x-2:hover .la-calendar-x-2__fx-leaf, .la-calendar-x-2.la-on .la-calendar-x-2__fx-leaf { animation: la-calendar-x-2-fx-leaf 0.8s both; }
.la-calendar-x-2:hover .la-calendar-x-2__stroke-a, .la-calendar-x-2.la-on .la-calendar-x-2__stroke-a { animation: la-calendar-x-2-stroke-a 0.8s both; }
.la-calendar-x-2:hover .la-calendar-x-2__stroke-b, .la-calendar-x-2.la-on .la-calendar-x-2__stroke-b { animation: la-calendar-x-2-stroke-b 0.8s both; }
@keyframes la-calendar-x-2-page {
  0%, 45% { transform: none; animation-timing-function: ease-out; }
  51.25% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  73.75%, 100% { transform: none; }
}
@keyframes la-calendar-x-2-head {
  0% { transform: none; animation-timing-function: ease-out; }
  16.2% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  45.13%, 100% { transform: none; }
}
@keyframes la-calendar-x-2-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  16.2% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  46.25%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-x-2-stroke-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  21.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  51.25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-x-2-stroke-b {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  28.88% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  68.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.75%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-x-2 .la-calendar-x-2__page, .la-calendar-x-2 .la-calendar-x-2__head, .la-calendar-x-2 .la-calendar-x-2__fx-leaf, .la-calendar-x-2 .la-calendar-x-2__stroke-a, .la-calendar-x-2 .la-calendar-x-2__stroke-b { animation: none !important; } }
`

export function CalendarX2Icon({ size = 24, animate, className, ...props }: CalendarX2IconProps) {
  const id = `la-calendar-x-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-beside`}>
          <path d="M0 0h24v13H14V24H0z" />
        </clipPath>
      </defs>
      <g className="la-calendar-x-2__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" />
        <path className="la-calendar-x-2__head" d="M3 9h18" />
        <g clipPath={`url(#${id}-beside)`}>
          <path className="la-calendar-x-2__fx-leaf" d="M3.5 21h17" />
        </g>
      </g>
      <path className="la-calendar-x-2__stroke-a" pathLength={1} d="m17 16 5 5" />
      <path className="la-calendar-x-2__stroke-b" pathLength={1} d="m17 21 5-5" />
    </svg>
  )
}

export default CalendarX2Icon
