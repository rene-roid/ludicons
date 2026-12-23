import { useId } from 'react'
import type { SVGProps } from 'react'

export interface CirclePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Now playing: the triangle fills up solid from its flat side to its tip, as play does, and gives a kick the way it
// points; then the progress runs clockwise all round the inside of the ring in a thick band. Once it is round, the
// band runs out after itself and the fill leaves the triangle through its tip.
const css = `
.la-circle-play .la-circle-play__fx-fill { opacity: 0; }
.la-circle-play .la-circle-play__fx-track { opacity: 0; stroke-linecap: butt; }
.la-circle-play:hover .la-circle-play__play, .la-circle-play.la-on .la-circle-play__play { animation: la-circle-play-kick 1.25s both; }
.la-circle-play:hover .la-circle-play__fx-fill, .la-circle-play.la-on .la-circle-play__fx-fill { animation: la-circle-play-run 1.25s both; }
.la-circle-play:hover .la-circle-play__fx-track, .la-circle-play.la-on .la-circle-play__fx-track { animation: la-circle-play-track 1.25s both; }
@keyframes la-circle-play-kick {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 27% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  36%, 100% { transform: none; }
}
@keyframes la-circle-play-run {
  0% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.3, .1, .7, .8); }
  20%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .9); }
  96% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; transform: translateX(9px); }
}
@keyframes la-circle-play-track {
  0%, 25.9% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .5, .9); }
  66%, 70% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-play .la-circle-play__play, .la-circle-play .la-circle-play__fx-fill, .la-circle-play .la-circle-play__fx-track { animation: none !important; } }
`

export function CirclePlayIcon({ size = 24, animate, className, ...props }: CirclePlayIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      <defs>
        <clipPath id={`la-circle-play-inside-${uid}`} clipPathUnits="userSpaceOnUse">
          <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
        </clipPath>
      </defs>
      <g className="la-circle-play__play">
        <g clipPath={`url(#la-circle-play-inside-${uid})`}>
          <rect className="la-circle-play__fx-fill" x="8" y="7" width="9" height="10" fill="currentColor" stroke="none" />
        </g>
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
      </g>
      <path className="la-circle-play__fx-track" pathLength={1} d="M12 4a8 8 0 0 1 0 16 8 8 0 0 1 0-16" strokeWidth={2.4} />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CirclePlayIcon
