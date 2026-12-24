import { type SVGProps, useId } from 'react'

export interface CalendarCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day ticked off: the page and its tick are turned up over the rings, and the tick is written on the fresh page in
// one stroke.
const css = `
.la-calendar-check .la-calendar-check__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-check .la-calendar-check__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-check .la-calendar-check__old-page { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-check .la-calendar-check__fx-old { opacity: 0; }
.la-calendar-check:hover .la-calendar-check__page, .la-calendar-check.la-on .la-calendar-check__page { animation: la-calendar-check-page 0.74s both; }
.la-calendar-check:hover .la-calendar-check__head, .la-calendar-check.la-on .la-calendar-check__head { animation: la-calendar-check-head 0.74s both; }
.la-calendar-check:hover .la-calendar-check__fx-leaf, .la-calendar-check.la-on .la-calendar-check__fx-leaf { animation: la-calendar-check-fx-leaf 0.74s both; }
.la-calendar-check:hover .la-calendar-check__old-page, .la-calendar-check.la-on .la-calendar-check__old-page { animation: la-calendar-check-old-page 0.74s both; }
.la-calendar-check:hover .la-calendar-check__fx-old, .la-calendar-check.la-on .la-calendar-check__fx-old { animation: la-calendar-check-fx-old 0.74s both; }
.la-calendar-check:hover .la-calendar-check__mark, .la-calendar-check.la-on .la-calendar-check__mark { animation: la-calendar-check-mark 0.74s both; }
@keyframes la-calendar-check-page {
  0%, 48.65% { transform: none; animation-timing-function: ease-out; }
  55.41% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  79.73%, 100% { transform: none; }
}
@keyframes la-calendar-check-head {
  0% { transform: none; animation-timing-function: ease-out; }
  17.51% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48.65% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  48.78%, 100% { transform: none; }
}
@keyframes la-calendar-check-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.7% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  17.51% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48.65% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-check-old-page {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.7% { transform: translateY(-6.4px) skewY(-9deg); animation-timing-function: ease-out; }
  17.51% { transform: translateY(-8.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48.65% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  50%, 100% { transform: none; }
}
@keyframes la-calendar-check-fx-old {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48.65%, 100% { opacity: 0; }
}
@keyframes la-calendar-check-mark {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  56.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.84%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-check .la-calendar-check__page, .la-calendar-check .la-calendar-check__head, .la-calendar-check .la-calendar-check__fx-leaf, .la-calendar-check .la-calendar-check__old-page, .la-calendar-check .la-calendar-check__fx-old, .la-calendar-check .la-calendar-check__mark { animation: none !important; } }
`

export function CalendarCheckIcon({ size = 24, animate, className, ...props }: CalendarCheckIconProps) {
  const id = `la-calendar-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-calendar-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-old`}>
          <path className="la-calendar-check__old-page" d="M-6 -30h36v53H-6z" />
        </clipPath>
      </defs>
      <g className="la-calendar-check__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path className="la-calendar-check__head" d="M3 9h18" />
        <path className="la-calendar-check__fx-leaf" d="M3.5 21h17" />
        <g clipPath={`url(#${id}-old)`}>
          <path className="la-calendar-check__fx-old" d="m9 15 2 2 4-4" />
        </g>
        <path className="la-calendar-check__mark" pathLength={1} d="m9 15 2 2 4-4" />
      </g>
    </svg>
  )
}

export default CalendarCheckIcon
