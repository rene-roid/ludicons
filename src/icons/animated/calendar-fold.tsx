import { type SVGProps, useId } from 'react'

export interface CalendarFoldIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A peek ahead: the folded corner is picked up and the page peels back, right up to its header, and the next page
// shows under it: a red-letter day, solid with a white star on it; then the page is let go and flops down again,
// back to its little dog-ear, with a thud.
const css = `
.la-calendar-fold .la-calendar-fold__fx-under, .la-calendar-fold .la-calendar-fold__fx-next, .la-calendar-fold .la-calendar-fold__fx-flap { opacity: 0; }
.la-calendar-fold .la-calendar-fold__fx-next { transform-box: view-box; transform-origin: 21px 21px; }
.la-calendar-fold .la-calendar-fold__fx-flap { transform-box: view-box; transform-origin: 21px 21px; }
.la-calendar-fold .la-calendar-fold__star { transform-box: view-box; transform-origin: 17.9px 17.9px; }
.la-calendar-fold:hover .la-calendar-fold__thud, .la-calendar-fold.la-on .la-calendar-fold__thud { animation: la-calendar-fold-thud 1s both; }
.la-calendar-fold:hover .la-calendar-fold__body, .la-calendar-fold.la-on .la-calendar-fold__body { animation: la-calendar-fold-body 1s both; }
.la-calendar-fold:hover .la-calendar-fold__fx-under, .la-calendar-fold.la-on .la-calendar-fold__fx-under { animation: la-calendar-fold-under 1s both; }
.la-calendar-fold:hover .la-calendar-fold__fx-next, .la-calendar-fold.la-on .la-calendar-fold__fx-next { animation: la-calendar-fold-next 1s both; }
.la-calendar-fold:hover .la-calendar-fold__fx-flap, .la-calendar-fold.la-on .la-calendar-fold__fx-flap { animation: la-calendar-fold-flap 1s both; }
.la-calendar-fold:hover .la-calendar-fold__star, .la-calendar-fold.la-on .la-calendar-fold__star { animation: la-calendar-fold-star 1s both; }
@keyframes la-calendar-fold-thud {
  0%, 79% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-calendar-fold-body {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 1; }
}
@keyframes la-calendar-fold-under {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; }
}
@keyframes la-calendar-fold-next {
  0% { opacity: 0; transform: scale(1); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1); animation-timing-function: ease-in-out; }
  11% { opacity: 1; transform: scale(.86); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38%, 62% { opacity: 1; transform: scale(2); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79% { opacity: 1; transform: scale(1); animation-timing-function: steps(1, end); }
  79.2% { opacity: 0; transform: scale(1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-fold-flap {
  0% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: ease-in-out; }
  11% { opacity: 1; transform: scale(.86); stroke-width: 2.3px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38%, 62% { opacity: 1; transform: scale(2); stroke-width: 1px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  79.2% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-calendar-fold-star {
  0%, 23% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 62% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71% { transform: scale(0); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-fold .la-calendar-fold__thud, .la-calendar-fold .la-calendar-fold__body, .la-calendar-fold .la-calendar-fold__fx-under, .la-calendar-fold .la-calendar-fold__fx-next, .la-calendar-fold .la-calendar-fold__fx-flap, .la-calendar-fold .la-calendar-fold__star { animation: none !important; } }
`

export function CalendarFoldIcon({ size = 24, animate, className, ...props }: CalendarFoldIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-calendar-fold-day-${uid}`
  const dayOffId = `la-calendar-fold-day-off-${uid}`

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
      className={`la-calendar-fold${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={dayId}>
          <path d="M3 8h19v11a3 3 0 0 1-3 3H3z" />
        </clipPath>
        <mask id={dayOffId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-fold__star" fill="#000" stroke="none" d="M17.9 14.8L18.7 16.8L20.8 16.9L19.2 18.3L19.7 20.4L17.9 19.2L16.1 20.4L16.6 18.3L15.0 16.9L17.1 16.8z" />
        </mask>
      </defs>
      <g className="la-calendar-fold__thud">
        <path d="M16 2v3" />
        <path className="la-calendar-fold__body" d="M21 15V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10v-5a1 1 0 0 1 1-1za2.4 2.4 0 0 1-.706 1.706l-3.588 3.588A2.4 2.4 0 0 1 15 21" />
        <rect className="la-calendar-fold__fx-under" x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M8 2v3" />
        <g clipPath={`url(#${dayId})`}>
          <g mask={`url(#${dayOffId})`}>
            <path className="la-calendar-fold__fx-next" fill="currentColor" stroke="none" d="M23 13v10H13z" />
          </g>
          <path className="la-calendar-fold__fx-flap" d="M21 15h-5a1 1 0 0 0-1 1v5" />
        </g>
      </g>
    </svg>
  )
}

export default CalendarFoldIcon
