import type { SVGProps } from 'react'

export interface EllipsisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// And so on: the top dot swings out around the other two and lands below them as they move up a place, then the next one
// follows it round. The dots are alike, so the column ends exactly as it began.
const css = `
.la-ellipsis-vertical .la-ellipsis-vertical__first, .la-ellipsis-vertical .la-ellipsis-vertical__middle, .la-ellipsis-vertical .la-ellipsis-vertical__last { transform-box: view-box; transform-origin: 12px 12px; }
.la-ellipsis-vertical:hover .la-ellipsis-vertical__first, .la-ellipsis-vertical.la-on .la-ellipsis-vertical__first { animation: la-ellipsis-vertical-first 1.1s both; }
.la-ellipsis-vertical:hover .la-ellipsis-vertical__middle, .la-ellipsis-vertical.la-on .la-ellipsis-vertical__middle { animation: la-ellipsis-vertical-middle 1.1s both; }
.la-ellipsis-vertical:hover .la-ellipsis-vertical__last, .la-ellipsis-vertical.la-on .la-ellipsis-vertical__last { animation: la-ellipsis-vertical-last 1.1s both; }
@keyframes la-ellipsis-vertical-first {
  0% { transform: rotate(0deg) translateY(0); animation-timing-function: ease-out; }
  12% { transform: rotate(-16deg) translateY(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  48%, 60% { transform: rotate(180deg) translateY(0); animation-timing-function: ease-in-out; }
  82%, 99.9% { transform: rotate(180deg) translateY(7px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-ellipsis-vertical-middle {
  0%, 16% { transform: rotate(0deg) translateY(0); animation-timing-function: ease-in-out; }
  36%, 50% { transform: rotate(0deg) translateY(-7px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 99.9% { transform: rotate(180deg) translateY(-7px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-ellipsis-vertical-last {
  0%, 18% { transform: translateY(0); animation-timing-function: ease-in-out; }
  38%, 58% { transform: translateY(-7px); animation-timing-function: ease-in-out; }
  78%, 99.9% { transform: translateY(-14px); animation-timing-function: steps(1, start); }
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
