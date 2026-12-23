import type { SVGProps } from 'react'

export interface SquarePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Play: circle-play's kick in a square: the triangle is cocked back to the left, squashed against its flat side, then
// kicks forward to the right, the way it points, stops clear of the frame, holds a beat and eases back into place.
const css = `
.la-square-play .la-square-play__play { transform-box: view-box; transform-origin: 9px 12px; }
.la-square-play:hover .la-square-play__play, .la-square-play.la-on .la-square-play__play { animation: la-square-play-kick .95s both; }
@keyframes la-square-play-kick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 33% { transform: translateX(-2.5px) scaleX(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 56% { transform: translateX(1.5px); animation-timing-function: ease-in-out; }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-play .la-square-play__play { animation: none !important; } }
`

export function SquarePlayIcon({ size = 24, animate, className, ...props }: SquarePlayIconProps) {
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
      className={`la-square-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-play__play">
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquarePlayIcon
