import { type SVGProps } from 'react'

export interface EllipsisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// And so on: the first dot swings round the other two and lands at the far end as they move up a place. The dots are
// alike, so the column ends exactly as it began.
const css = `
.la-ellipsis-vertical .la-ellipsis-vertical__first { transform-box: view-box; transform-origin: 12px 12px; }
.la-ellipsis-vertical:hover .la-ellipsis-vertical__first, .la-ellipsis-vertical.la-on .la-ellipsis-vertical__first { animation: la-ellipsis-vertical-first 0.75s both; }
.la-ellipsis-vertical:hover .la-ellipsis-vertical__middle, .la-ellipsis-vertical.la-on .la-ellipsis-vertical__middle { animation: la-ellipsis-vertical-middle 0.75s both; }
.la-ellipsis-vertical:hover .la-ellipsis-vertical__last, .la-ellipsis-vertical.la-on .la-ellipsis-vertical__last { animation: la-ellipsis-vertical-last 0.75s both; }
@keyframes la-ellipsis-vertical-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  93.33%, 99.87% { transform: rotate(180deg); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-ellipsis-vertical-middle {
  0%, 14.67% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64%, 99.87% { transform: translateY(-7px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-ellipsis-vertical-last {
  0%, 25.33% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74.67%, 99.87% { transform: translateY(-7px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ellipsis-vertical .la-ellipsis-vertical__first, .la-ellipsis-vertical .la-ellipsis-vertical__middle, .la-ellipsis-vertical .la-ellipsis-vertical__last { animation: none !important; } }
`

export function EllipsisVerticalIcon({ size = 24, animate, className, ...props }: EllipsisVerticalIconProps) {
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
      className={`la-ellipsis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-ellipsis-vertical__middle" cx="12" cy="12" r="1" />
      <circle className="la-ellipsis-vertical__first" cx="12" cy="5" r="1" />
      <circle className="la-ellipsis-vertical__last" cx="12" cy="19" r="1" />
    </svg>
  )
}

export default EllipsisVerticalIcon
