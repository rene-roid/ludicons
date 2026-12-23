import type { SVGProps } from 'react'

export interface LayoutFreeformIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragged wherever you like: the right tile is picked up, tilts and is carried down to the free corner, dropped
// there for a beat, then picked up again and carried back.
const css = `
.la-layout-freeform .la-layout-freeform__tile { transform-box: fill-box; transform-origin: center; }
.la-layout-freeform:hover .la-layout-freeform__tile, .la-layout-freeform.la-on .la-layout-freeform__tile { animation: la-layout-freeform-tile 1.1s both; }
@keyframes la-layout-freeform-tile {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translate(-.4px, -1.2px) rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  28% { transform: translate(-.6px, 5px) rotate(16deg); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  44%, 55% { transform: translate(0, 10px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  69% { transform: translate(-.6px, 5px) rotate(-14deg); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-freeform .la-layout-freeform__tile { animation: none !important; } }
`

export function LayoutFreeformIcon({ size = 24, animate, className, ...props }: LayoutFreeformIconProps) {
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
      className={`la-layout-freeform${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect className="la-layout-freeform__tile" width="7" height="7" x="14" y="4" rx="1" />
      <rect width="7" height="7" x="4" y="14" rx="1" />
    </svg>
  )
}

export default LayoutFreeformIcon
