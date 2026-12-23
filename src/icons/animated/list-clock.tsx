import type { SVGProps } from 'react'

export interface ListClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On schedule: the clock is wound back a full turn while the rows are reeled in, then the hands tick round in three strong
// ticks and each tick fires the next row out again.
const css = `
.la-list-clock .la-list-clock__hands { transform-box: view-box; transform-origin: 17px 15.2px; }
.la-list-clock:hover .la-list-clock__row-1, .la-list-clock.la-on .la-list-clock__row-1 { animation: la-list-clock-shoot-1 1s linear both; }
.la-list-clock:hover .la-list-clock__row-2, .la-list-clock.la-on .la-list-clock__row-2 { animation: la-list-clock-shoot-2 1s linear both; }
.la-list-clock:hover .la-list-clock__row-3, .la-list-clock.la-on .la-list-clock__row-3 { animation: la-list-clock-shoot-3 1s linear both; }
.la-list-clock:hover .la-list-clock__hands, .la-list-clock.la-on .la-list-clock__hands { animation: la-list-clock-tick 1s linear both; }
@keyframes la-list-clock-shoot-1 {
  0% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 42% { stroke-dasharray: .08 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  75%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-clock-shoot-2 {
  0%, 3% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33%, 54% { stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  87%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-clock-shoot-3 {
  0%, 6% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 66% { stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  99%, 100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-list-clock-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32%, 38% { transform: rotate(-360deg); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  46%, 50% { transform: rotate(-240deg); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  58%, 62% { transform: rotate(-120deg); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-list-clock .la-list-clock__row-1, .la-list-clock .la-list-clock__row-2, .la-list-clock .la-list-clock__row-3, .la-list-clock .la-list-clock__hands { animation: none !important; } }
`

export function ListClockIcon({ size = 24, animate, className, ...props }: ListClockIconProps) {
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
      className={`la-list-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-clock__row-1" pathLength={1} d="M3 5h18" />
      <path className="la-list-clock__row-2" pathLength={1} d="M3 12h5.341" />
      <path className="la-list-clock__row-3" pathLength={1} d="M3 19h5.462" />
      <circle cx="17" cy="15" r="5" />
      <path className="la-list-clock__hands" d="M17 13.5v1.7l1 .625" />
    </svg>
  )
}

export default ListClockIcon
