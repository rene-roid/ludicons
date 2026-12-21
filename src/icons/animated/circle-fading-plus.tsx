import type { SVGProps } from 'react'

export interface CircleFadingPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added, then loading: the plus is the cause here. It is tapped: both bars are drawn in toward the middle to stubs
// two-thirds their length (never a dot) and held a moment while the progress ring winds back a little; the plus snaps back out to full size
// and its release sets the ring whirling a full turn the way its fading tail trails (circle-fading-check's spin),
// slowing to a stop.
// Each bar is a centred dash (dasharray f 2, offset -(1 - f) / 2), so it shrinks toward the middle from both ends and
// keeps round caps; at rest the dash is 1.05 from offset 0, the whole stroke.
// Every piece of the ring lies on the circle of radius 10 round (12, 12), so the turn never leaves the frame.
const css = `
.la-circle-fading-plus .la-circle-fading-plus__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus:hover .la-circle-fading-plus__ring, .la-circle-fading-plus.la-on .la-circle-fading-plus__ring { animation: la-circle-fading-plus-spin 1.15s both; }
@keyframes la-circle-fading-plus-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 19% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  82% { transform: rotate(-360deg); }
  82.01%, 100% { transform: none; }
}
.la-circle-fading-plus:hover .la-circle-fading-plus__across, .la-circle-fading-plus.la-on .la-circle-fading-plus__across,
.la-circle-fading-plus:hover .la-circle-fading-plus__upright, .la-circle-fading-plus.la-on .la-circle-fading-plus__upright { animation: la-circle-fading-plus-tap 1.15s both; }
@keyframes la-circle-fading-plus-tap {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .5); }
  11%, 20% { stroke-dasharray: .65 2; stroke-dashoffset: -.175; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-plus .la-circle-fading-plus__ring, .la-circle-fading-plus .la-circle-fading-plus__across, .la-circle-fading-plus .la-circle-fading-plus__upright { animation: none !important; } }
`

export function CircleFadingPlusIcon({ size = 24, animate, className, ...props }: CircleFadingPlusIconProps) {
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
      className={`la-circle-fading-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-fading-plus__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <path className="la-circle-fading-plus__upright" pathLength={1} d="M12 8v8" />
      <path className="la-circle-fading-plus__across" pathLength={1} d="M16 12H8" />
    </svg>
  )
}

export default CircleFadingPlusIcon
