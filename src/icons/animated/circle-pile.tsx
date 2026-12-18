import type { SVGProps } from 'react'

export interface CirclePileIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Topped off: the top ball of the pyramid is gripped, pressed into its notch a moment, then lifted straight up off
// the pile, hangs a beat and is dropped back, falling faster and faster; it lands hard in its notch, sinking into it a moment and wedging
// the two balls under it apart sideways, and they roll back in under it as it settles. The bottom row sits on the
// floor and holds still. The pile fills the frame, so the lift is 1.9u, which keeps the ball just inside the top
// edge; the drop's weight is carried by the wedge. The balls are rigid, so nothing squashes.
const css = `
.la-circle-pile .la-circle-pile__top { transform-box: view-box; transform-origin: 12px 7px; }
.la-circle-pile:hover .la-circle-pile__top, .la-circle-pile.la-on .la-circle-pile__top { animation: la-circle-pile-drop 0.9s both; }
.la-circle-pile:hover .la-circle-pile__mid-l, .la-circle-pile.la-on .la-circle-pile__mid-l { animation: la-circle-pile-wedge-l 0.9s both; }
.la-circle-pile:hover .la-circle-pile__mid-r, .la-circle-pile.la-on .la-circle-pile__mid-r { animation: la-circle-pile-wedge-r 0.9s both; }
@keyframes la-circle-pile-drop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translateY(.4px); animation-timing-function: cubic-bezier(.2, .8, .35, 1); }
  27%, 35% { transform: translateY(-1.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: none; animation-timing-function: linear; }
  47%, 52% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-circle-pile-wedge-l {
  0%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 55% { transform: translateX(-1.6px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-circle-pile-wedge-r {
  0%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51%, 55% { transform: translateX(1.6px); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-pile .la-circle-pile__top, .la-circle-pile .la-circle-pile__mid-l, .la-circle-pile .la-circle-pile__mid-r { animation: none !important; } }
`

export function CirclePileIcon({ size = 24, animate, className, ...props }: CirclePileIconProps) {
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
      className={`la-circle-pile${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="19" r="2" />
      <circle className="la-circle-pile__top" cx="12" cy="5" r="2" />
      <circle className="la-circle-pile__mid-r" cx="16" cy="12" r="2" />
      <circle cx="20" cy="19" r="2" />
      <circle cx="4" cy="19" r="2" />
      <circle className="la-circle-pile__mid-l" cx="8" cy="12" r="2" />
    </svg>
  )
}

export default CirclePileIcon
