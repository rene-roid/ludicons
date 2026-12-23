import type { SVGProps } from 'react'

export interface RectangleHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A screen turned by hand: it winds back a little, swings a quarter turn up into portrait, stays there a beat, and turns
// on another quarter into landscape. The long corners shrink in a touch mid-turn so they stay inside the frame; half a
// turn round, the outline is the same, so it ends at rest.
const css = `
.la-rectangle-horizontal .la-rectangle-horizontal__screen { transform-box: view-box; transform-origin: 12px 12px; }
.la-rectangle-horizontal:hover .la-rectangle-horizontal__screen, .la-rectangle-horizontal.la-on .la-rectangle-horizontal__screen { animation: la-rectangle-horizontal-turn 1.15s both; }
@keyframes la-rectangle-horizontal-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  26% { transform: rotate(40deg) scale(.94); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  42%, 56% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  70% { transform: rotate(135deg) scale(.94); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  92%, 99.9% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal .la-rectangle-horizontal__screen { animation: none !important; } }
`

export function RectangleHorizontalIcon({ size = 24, animate, className, ...props }: RectangleHorizontalIconProps) {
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
      className={`la-rectangle-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-rectangle-horizontal__screen" x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default RectangleHorizontalIcon
