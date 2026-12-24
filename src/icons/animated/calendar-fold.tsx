import { type SVGProps, useId } from 'react'

export interface CalendarFoldIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A look at the next page: the folded corner is picked up and folded further back across the page, is held there a
// moment and laid down again to its little dog-ear.
const css = `
.la-calendar-fold .la-calendar-fold__fx-page, .la-calendar-fold .la-calendar-fold__fx-fold { opacity: 0; }
.la-calendar-fold .la-calendar-fold__fx-fold, .la-calendar-fold .la-calendar-fold__cut { transform-box: view-box; transform-origin: 21px 21px; }
.la-calendar-fold:hover .la-calendar-fold__body, .la-calendar-fold.la-on .la-calendar-fold__body { animation: la-calendar-fold-body 0.95s both; }
.la-calendar-fold:hover .la-calendar-fold__fx-page, .la-calendar-fold.la-on .la-calendar-fold__fx-page { animation: la-calendar-fold-fx-page 0.95s both; }
.la-calendar-fold:hover .la-calendar-fold__fx-fold, .la-calendar-fold.la-on .la-calendar-fold__fx-fold { animation: la-calendar-fold-fx-fold 0.95s both; }
.la-calendar-fold:hover .la-calendar-fold__cut, .la-calendar-fold.la-on .la-calendar-fold__cut { animation: la-calendar-fold-cut 0.95s both; }
@keyframes la-calendar-fold-body {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.74%, 100% { opacity: 1; }
}
@keyframes la-calendar-fold-fx-page {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.74%, 100% { opacity: 0; }
}
@keyframes la-calendar-fold-fx-fold {
  0% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.74%, 54.74% { opacity: 1; transform: scale(1.62); stroke-width: 1.235px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  94.84%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-calendar-fold-cut {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.74%, 54.74% { transform: scale(1.62); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-fold .la-calendar-fold__body, .la-calendar-fold .la-calendar-fold__fx-page, .la-calendar-fold .la-calendar-fold__fx-fold, .la-calendar-fold .la-calendar-fold__cut { animation: none !important; } }
`

export function CalendarFoldIcon({ size = 24, animate, className, ...props }: CalendarFoldIconProps) {
  const id = `la-calendar-fold-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-whole`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-fold__cut" fill="#000" stroke="none" d="M15 24v-8a1 1 0 0 1 1-1h8v9z" />
        </mask>
      </defs>
      <path d="M16 2v3" />
      <path className="la-calendar-fold__body" d="M21 15V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10v-5a1 1 0 0 1 1-1za2.4 2.4 0 0 1-.706 1.706l-3.588 3.588A2.4 2.4 0 0 1 15 21" />
      <g mask={`url(#${id}-whole)`}>
        <path className="la-calendar-fold__fx-page" d="M21 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2z" />
      </g>
      <path className="la-calendar-fold__fx-fold" d="M15 21v-5a1 1 0 0 1 1-1h5a2.4 2.4 0 0 1-.706 1.706l-3.588 3.588A2.4 2.4 0 0 1 15 21" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
    </svg>
  )
}

export default CalendarFoldIcon
