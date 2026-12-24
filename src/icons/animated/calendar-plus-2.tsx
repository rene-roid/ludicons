import { type SVGProps, useId } from 'react'

export interface CalendarPlus2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The page and its plus are turned up over the rings, and the plus is drawn on the fresh page, one stroke and then the
// other.
const css = `
.la-calendar-plus-2 .la-calendar-plus-2__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-plus-2 .la-calendar-plus-2__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-plus-2 .la-calendar-plus-2__old-page { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-plus-2 .la-calendar-plus-2__fx-old { opacity: 0; }
.la-calendar-plus-2:hover .la-calendar-plus-2__page, .la-calendar-plus-2.la-on .la-calendar-plus-2__page { animation: la-calendar-plus-2-page 0.8s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__head, .la-calendar-plus-2.la-on .la-calendar-plus-2__head { animation: la-calendar-plus-2-head 0.8s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__fx-leaf, .la-calendar-plus-2.la-on .la-calendar-plus-2__fx-leaf { animation: la-calendar-plus-2-fx-leaf 0.8s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__old-page, .la-calendar-plus-2.la-on .la-calendar-plus-2__old-page { animation: la-calendar-plus-2-old-page 0.8s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__fx-old, .la-calendar-plus-2.la-on .la-calendar-plus-2__fx-old { animation: la-calendar-plus-2-fx-old 0.8s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__mark-a, .la-calendar-plus-2.la-on .la-calendar-plus-2__mark-a { animation: la-calendar-plus-2-mark-a 0.8s both; }
.la-calendar-plus-2:hover .la-calendar-plus-2__mark-b, .la-calendar-plus-2.la-on .la-calendar-plus-2__mark-b { animation: la-calendar-plus-2-mark-b 0.8s both; }
@keyframes la-calendar-plus-2-page {
  0%, 45% { transform: none; animation-timing-function: ease-out; }
  51.25% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  73.75%, 100% { transform: none; }
}
@keyframes la-calendar-plus-2-head {
  0% { transform: none; animation-timing-function: ease-out; }
  16.2% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  45.13%, 100% { transform: none; }
}
@keyframes la-calendar-plus-2-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  16.2% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  46.25%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-plus-2-old-page {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.5% { transform: translateY(-6.4px) skewY(-9deg); animation-timing-function: ease-out; }
  16.2% { transform: translateY(-8.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45% { transform: translateY(-15px); animation-timing-function: steps(1, end); }
  46.25%, 100% { transform: none; }
}
@keyframes la-calendar-plus-2-fx-old {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; }
}
@keyframes la-calendar-plus-2-mark-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  51.25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-plus-2-mark-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  68.75% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.75%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-plus-2 .la-calendar-plus-2__page, .la-calendar-plus-2 .la-calendar-plus-2__head, .la-calendar-plus-2 .la-calendar-plus-2__fx-leaf, .la-calendar-plus-2 .la-calendar-plus-2__old-page, .la-calendar-plus-2 .la-calendar-plus-2__fx-old, .la-calendar-plus-2 .la-calendar-plus-2__mark-a, .la-calendar-plus-2 .la-calendar-plus-2__mark-b { animation: none !important; } }
`

export function CalendarPlus2Icon({ size = 24, animate, className, ...props }: CalendarPlus2IconProps) {
  const id = `la-calendar-plus-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-calendar-plus-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-old`}>
          <path className="la-calendar-plus-2__old-page" d="M-6 -30h36v53H-6z" />
        </clipPath>
      </defs>
      <g className="la-calendar-plus-2__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path className="la-calendar-plus-2__head" d="M3 9h18" />
        <path className="la-calendar-plus-2__fx-leaf" d="M3.5 21h17" />
        <g clipPath={`url(#${id}-old)`}>
          <g className="la-calendar-plus-2__fx-old">
            <path className="la-calendar-plus-2__fx-old-a" d="M12 13v4" />
            <path className="la-calendar-plus-2__fx-old-b" d="M10 15h4" />
          </g>
        </g>
        <path className="la-calendar-plus-2__mark-a" pathLength={1} d="M12 13v4" />
        <path className="la-calendar-plus-2__mark-b" pathLength={1} d="M10 15h4" />
      </g>
    </svg>
  )
}

export default CalendarPlus2Icon
