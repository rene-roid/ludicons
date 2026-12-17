import type { SVGProps } from 'react'

export interface CircleFadingPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then added: circle-fading-check's spin: the progress ring winds back, whirls a full turn the way its fading
// tail trails and slows to a stop. While it slows both bars of the plus are drawn in toward the middle, to stubs half
// their length (never a dot); once the ring has stopped they are thrown back out together (one bar ahead of the other
// would read as a minus), past their full length to 1.28×, hold a beat 2.8u clear of the ring and ease back.
// The overshoot past the path's length is a scale of each short bar along its own axis about the centre.
// Each bar is a centred dash (dasharray f 2, offset -(1 - f) / 2), so it shrinks toward the middle from both ends and
// keeps round caps; at rest the dash is 1.05 from offset 0, the whole stroke.
const css = `
.la-circle-fading-plus .la-circle-fading-plus__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus:hover .la-circle-fading-plus__ring, .la-circle-fading-plus.la-on .la-circle-fading-plus__ring { animation: la-circle-fading-plus-spin 1.3s both; }
@keyframes la-circle-fading-plus-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  60% { transform: rotate(-360deg); }
  60.01%, 100% { transform: none; }
}
.la-circle-fading-plus .la-circle-fading-plus__across { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus .la-circle-fading-plus__upright { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus:hover .la-circle-fading-plus__across, .la-circle-fading-plus.la-on .la-circle-fading-plus__across { animation: la-circle-fading-plus-build 1.3s both, la-circle-fading-plus-throw-x 1.3s both; }
.la-circle-fading-plus:hover .la-circle-fading-plus__upright, .la-circle-fading-plus.la-on .la-circle-fading-plus__upright { animation: la-circle-fading-plus-build 1.3s both, la-circle-fading-plus-throw-y 1.3s both; }
@keyframes la-circle-fading-plus-build {
  0%, 34% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  58%, 60% { stroke-dasharray: .5 2; stroke-dashoffset: -.25; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-circle-fading-plus-throw-x {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 70% { transform: scaleX(1.28); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-circle-fading-plus-throw-y {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 70% { transform: scaleY(1.28); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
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
