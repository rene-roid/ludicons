import type { SVGProps } from 'react'

export interface EllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// And so on: the first dot leapfrogs over the other two and lands at the front as they move up a place, then the next one follows
// it over. The dots are alike, so the row ends exactly as it began.
const css = `
.la-ellipsis .la-ellipsis__first, .la-ellipsis .la-ellipsis__middle, .la-ellipsis .la-ellipsis__last { transform-box: view-box; transform-origin: 12px 12px; }
.la-ellipsis:hover .la-ellipsis__first, .la-ellipsis.la-on .la-ellipsis__first { animation: la-ellipsis-first 1.1s both; }
.la-ellipsis:hover .la-ellipsis__middle, .la-ellipsis.la-on .la-ellipsis__middle { animation: la-ellipsis-middle 1.1s both; }
.la-ellipsis:hover .la-ellipsis__last, .la-ellipsis.la-on .la-ellipsis__last { animation: la-ellipsis-last 1.1s both; }
@keyframes la-ellipsis-first {
  0% { transform: rotate(0deg) translateX(0); animation-timing-function: ease-out; }
  12% { transform: rotate(-16deg) translateX(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  48%, 60% { transform: rotate(180deg) translateX(0); animation-timing-function: ease-in-out; }
  82%, 99.9% { transform: rotate(180deg) translateX(7px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-ellipsis-middle {
  0%, 16% { transform: rotate(0deg) translateX(0); animation-timing-function: ease-in-out; }
  36%, 50% { transform: rotate(0deg) translateX(-7px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 99.9% { transform: rotate(180deg) translateX(-7px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-ellipsis-last {
  0%, 18% { transform: translateX(0); animation-timing-function: ease-in-out; }
  38%, 58% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  78%, 99.9% { transform: translateX(-14px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ellipsis .la-ellipsis__first, .la-ellipsis .la-ellipsis__middle, .la-ellipsis .la-ellipsis__last { animation: none !important; } }
`

export function EllipsisIcon({ size = 24, animate, className, ...props }: EllipsisIconProps) {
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
      className={`la-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-ellipsis__middle" cx="12" cy="12" r="1" />
      <circle className="la-ellipsis__last" cx="19" cy="12" r="1" />
      <circle className="la-ellipsis__first" cx="5" cy="12" r="1" />
    </svg>
  )
}

export default EllipsisIcon
