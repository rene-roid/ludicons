import type { SVGProps } from 'react'

export interface RectangleVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A slab knocked over: it leans back, topples like a domino onto its long side, lies on the floor for a beat after the
// rigid thud, and is stood up again. It shrinks a touch while it stands on its corner so nothing leaves the frame.
const css = `
.la-rectangle-vertical .la-rectangle-vertical__slab { transform-box: view-box; transform-origin: 12px 12px; }
.la-rectangle-vertical:hover .la-rectangle-vertical__slab, .la-rectangle-vertical.la-on .la-rectangle-vertical__slab { animation: la-rectangle-vertical-topple 1.15s both; }
@keyframes la-rectangle-vertical-topple {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(-.3px) rotate(-7deg) scale(.97); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  30% { transform: translateY(.1px) rotate(32deg) scale(.91); animation-timing-function: cubic-bezier(.3, .3, .8, .7); }
  42%, 62% { transform: translateY(3px) rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  78% { transform: translateY(.1px) rotate(38deg) scale(.91); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-vertical .la-rectangle-vertical__slab { animation: none !important; } }
`

export function RectangleVerticalIcon({ size = 24, animate, className, ...props }: RectangleVerticalIconProps) {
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
      className={`la-rectangle-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-rectangle-vertical__slab" width="14" height="20" x="5" y="2" rx="2" />
    </svg>
  )
}

export default RectangleVerticalIcon
