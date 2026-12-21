import type { SVGProps } from 'react'

export interface CircleSpeedLinesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zoom!: the ball backs up 3.5u onto its speed lines, which shrink back into their far ends to make way, then it
// lunges forward to its place; the lines shoot out long behind it one after another, reaching after the ball, and
// slowly draw back to their length. The ball's front edge is on the frame (x 23), so it only moves backward.
// (Streaming dashes along the lines broke them into dots at 24px.)
const css = `
.la-circle-speed-lines .la-circle-speed-lines__line { transform-box: view-box; }
.la-circle-speed-lines .la-circle-speed-lines__line-mid { transform-origin: 2px 12px; }
.la-circle-speed-lines .la-circle-speed-lines__line-top { transform-origin: 3.5px 7px; }
.la-circle-speed-lines .la-circle-speed-lines__line-low { transform-origin: 4px 17px; }
.la-circle-speed-lines:hover .la-circle-speed-lines__ball, .la-circle-speed-lines.la-on .la-circle-speed-lines__ball { animation: la-circle-speed-lines-lunge 1.1s both; }
.la-circle-speed-lines:hover .la-circle-speed-lines__line, .la-circle-speed-lines.la-on .la-circle-speed-lines__line { animation: la-circle-speed-lines-reach 1.1s both; }
.la-circle-speed-lines:hover .la-circle-speed-lines__line-mid, .la-circle-speed-lines.la-on .la-circle-speed-lines__line-mid { animation-name: la-circle-speed-lines-reach-2; }
.la-circle-speed-lines:hover .la-circle-speed-lines__line-low, .la-circle-speed-lines.la-on .la-circle-speed-lines__line-low { animation-name: la-circle-speed-lines-reach-3; }
@keyframes la-circle-speed-lines-lunge {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 29% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-circle-speed-lines-reach {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 29% { transform: scaleX(.52); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  40% { transform: scaleX(1.25); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-circle-speed-lines-reach-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 30% { transform: scaleX(.52); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  44% { transform: scaleX(1.25); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-circle-speed-lines-reach-3 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 31% { transform: scaleX(.52); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  48% { transform: scaleX(1.25); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-speed-lines .la-circle-speed-lines__ball, .la-circle-speed-lines .la-circle-speed-lines__line { animation: none !important; } }
`

export function CircleSpeedLinesIcon({ size = 24, animate, className, ...props }: CircleSpeedLinesIconProps) {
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
      className={`la-circle-speed-lines${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-speed-lines__line la-circle-speed-lines__line-mid">
        <path d="M6 12H2" />
      </g>
      <g className="la-circle-speed-lines__line la-circle-speed-lines__line-low">
        <path d="M7.338 17H4" />
      </g>
      <g className="la-circle-speed-lines__line la-circle-speed-lines__line-top">
        <path d="M7.338 7H3.5" />
      </g>
      <circle className="la-circle-speed-lines__ball" cx="16" cy="12" r="6" />
    </svg>
  )
}

export default CircleSpeedLinesIcon
