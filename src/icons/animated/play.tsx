import { useId } from 'react'
import type { SVGProps } from 'react'

export interface PlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing: the triangle fills up solid from its flat side to its tip, like a track running; when the fill reaches the tip
// the solid triangle gives one kick the way it points, then the fill runs out through the tip and leaves it empty.
// The fill is clipped to the inside of the triangle.
const css = `
.la-play .la-play__fx-fill { opacity: 0; }
.la-play:hover .la-play__play, .la-play.la-on .la-play__play { animation: la-play-kick 1.1s both; }
.la-play:hover .la-play__fx-fill, .la-play.la-on .la-play__fx-fill { animation: la-play-run 1.1s both; }
@keyframes la-play-run {
  0% { opacity: 1; transform: translateX(-16.5px); animation-timing-function: cubic-bezier(.3, .1, .7, .8); }
  42%, 60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .9); }
  98% { opacity: 1; transform: translateX(16px); animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; transform: translateX(16px); }
}
@keyframes la-play-kick {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 58% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-play .la-play__play, .la-play .la-play__fx-fill { animation: none !important; } }
`

export function PlayIcon({ size = 24, animate, className, ...props }: PlayIconProps) {
  const clipId = `la-play-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
        </clipPath>
      </defs>
      <g className="la-play__play">
        <g clipPath={`url(#${clipId})`}>
          <rect className="la-play__fx-fill" x="4" y="2" width="18" height="20" fill="currentColor" stroke="none" />
        </g>
        <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
      </g>
    </svg>
  )
}

export default PlayIcon
