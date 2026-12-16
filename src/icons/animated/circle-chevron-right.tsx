import type { SVGProps } from 'react'

export interface CircleChevronRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next (shared by circle-chevron-left and -right): like a next button being pressed, the chevron is drawn back
// the other way, then dashes hard right the way it points, stretching a little as it goes; it stops dead with a slight
// squash 2u short of the ring, holds a beat, and eases back home a little quicker than it went (chevron-right's back dash).
// The chevron scales about its own tip, so the stretch and squash stay on its line of travel.
const css = `
.la-circle-chevron-right .la-circle-chevron-right__v { transform-box: view-box; transform-origin: 14px 12px; }
.la-circle-chevron-right:hover .la-circle-chevron-right__v, .la-circle-chevron-right.la-on .la-circle-chevron-right__v { animation: la-circle-chevron-right-dash 1s both; }
@keyframes la-circle-chevron-right-dash {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(-2px) scale(.94, 1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { transform: translateX(3.2px) scale(1.1, .96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 48% { transform: translateX(4px) scale(.92, 1.04); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevron-right .la-circle-chevron-right__v { animation: none !important; } }
`

export function CircleChevronRightIcon({ size = 24, animate, className, ...props }: CircleChevronRightIconProps) {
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
      className={`la-circle-chevron-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-chevron-right__v" d="m10 8 4 4-4 4" />
    </svg>
  )
}

export default CircleChevronRightIcon
