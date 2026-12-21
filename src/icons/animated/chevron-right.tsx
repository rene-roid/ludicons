import type { SVGProps } from 'react'

export interface ChevronRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Forward: chevron-left mirrored. Like a next button being pressed, the chevron is drawn back to the left, then dashes hard
// to the right the way it points, stretching a little as it goes; it stops dead with a slight squash, holds a beat, and eases home.
// The chevron scales about its own tip, so the stretch and squash stay on its line of travel.
const css = `
.la-chevron-right .la-chevron-right__v { transform-box: view-box; transform-origin: 15px 12px; }
.la-chevron-right:hover .la-chevron-right__v, .la-chevron-right.la-on .la-chevron-right__v { animation: la-chevron-right-forward 1s both; }
@keyframes la-chevron-right-forward {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(-2.2px) scale(.94, 1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { transform: translateX(4px) scale(1.1, .96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 48% { transform: translateX(5px) scale(.92, 1.04); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-right .la-chevron-right__v { animation: none !important; } }
`

export function ChevronRightIcon({ size = 24, animate, className, ...props }: ChevronRightIconProps) {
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
      className={`la-chevron-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-right__v" d="m9 18 6-6-6-6" />
    </svg>
  )
}

export default ChevronRightIcon
