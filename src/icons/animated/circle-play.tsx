import type { SVGProps } from 'react'

export interface CirclePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Play: circle-fading-play's kick without the progress ring: the triangle is cocked back to the left, squashed against
// its flat side, 2u back; then it kicks forward to the right, the way it points, stretching, travels over 4u, stops
// 1.7u clear of the ring, holds a beat and eases back into place. The ring holds still.
const css = `
.la-circle-play .la-circle-play__play { transform-box: view-box; transform-origin: 9px 12px; }
.la-circle-play:hover .la-circle-play__play, .la-circle-play.la-on .la-circle-play__play { animation: la-circle-play-kick .95s both; }
@keyframes la-circle-play-kick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: translateX(-2px) scaleX(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateX(2.2px) scaleX(1.04); animation-timing-function: ease-out; }
  54% { transform: translateX(2.3px); animation-timing-function: ease-in-out; }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-play .la-circle-play__play { animation: none !important; } }
`

export function CirclePlayIcon({ size = 24, animate, className, ...props }: CirclePlayIconProps) {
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
      className={`la-circle-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-play__play">
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CirclePlayIcon
