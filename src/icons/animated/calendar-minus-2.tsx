import { type SVGProps, useId } from 'react'

export interface CalendarMinus2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The page and its minus are turned up over the rings, and the minus is drawn on the fresh page in one stroke.
const css = `
.la-calendar-minus-2 .la-calendar-minus-2__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-minus-2 .la-calendar-minus-2__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-minus-2 .la-calendar-minus-2__old-page { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-minus-2 .la-calendar-minus-2__fx-old { opacity: 0; }
.la-calendar-minus-2:hover .la-calendar-minus-2__page, .la-calendar-minus-2.la-on .la-calendar-minus-2__page { animation: la-calendar-minus-2-page 0.74s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__head, .la-calendar-minus-2.la-on .la-calendar-minus-2__head { animation: la-calendar-minus-2-head 0.74s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__fx-leaf, .la-calendar-minus-2.la-on .la-calendar-minus-2__fx-leaf { animation: la-calendar-minus-2-fx-leaf 0.74s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__old-page, .la-calendar-minus-2.la-on .la-calendar-minus-2__old-page { animation: la-calendar-minus-2-old-page 0.74s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__fx-old, .la-calendar-minus-2.la-on .la-calendar-minus-2__fx-old { animation: la-calendar-minus-2-fx-old 0.74s both; }
.la-calendar-minus-2:hover .la-calendar-minus-2__mark, .la-calendar-minus-2.la-on .la-calendar-minus-2__mark { animation: la-calendar-minus-2-mark 0.74s both; }
@keyframes la-calendar-minus-2-page {
  0%, 48.65% { transform: none; animation-timing-function: ease-out; }
  55.41% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  79.73%, 100% { transform: none; }
}
@keyframes la-calendar-minus-2-head {
  0% { transform: none; animation-timing-function: ease-out; }
  17.51% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48.65% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  48.78%, 100% { transform: none; }
}
@keyframes la-calendar-minus-2-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.7% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  17.51% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48.65% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-minus-2-old-page {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.7% { transform: translateY(-6.4px) skewY(-9deg); animation-timing-function: ease-out; }
  17.51% { transform: translateY(-8.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  48.65% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  50%, 100% { transform: none; }
}
@keyframes la-calendar-minus-2-fx-old {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48.65%, 100% { opacity: 0; }
}
@keyframes la-calendar-minus-2-mark {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  59.46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.49%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-minus-2 .la-calendar-minus-2__page, .la-calendar-minus-2 .la-calendar-minus-2__head, .la-calendar-minus-2 .la-calendar-minus-2__fx-leaf, .la-calendar-minus-2 .la-calendar-minus-2__old-page, .la-calendar-minus-2 .la-calendar-minus-2__fx-old, .la-calendar-minus-2 .la-calendar-minus-2__mark { animation: none !important; } }
`

export function CalendarMinus2Icon({ size = 24, animate, className, ...props }: CalendarMinus2IconProps) {
  const id = `la-calendar-minus-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-calendar-minus-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-old`}>
          <path className="la-calendar-minus-2__old-page" d="M-6 -30h36v53H-6z" />
        </clipPath>
      </defs>
      <g className="la-calendar-minus-2__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path className="la-calendar-minus-2__head" d="M3 9h18" />
        <path className="la-calendar-minus-2__fx-leaf" d="M3.5 21h17" />
        <g clipPath={`url(#${id}-old)`}>
          <path className="la-calendar-minus-2__fx-old" d="M10 15h4" />
        </g>
        <path className="la-calendar-minus-2__mark" pathLength={1} d="M10 15h4" />
      </g>
    </svg>
  )
}

export default CalendarMinus2Icon
