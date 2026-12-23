import { useId } from 'react'
import type { SVGProps } from 'react'

export interface SquarePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Now playing: the triangle fills up solid from its flat side to its tip, as play does, and gives a kick the way it
// points; then the progress runs clockwise all round the inside of the frame in a thick band. Once it is round, the
// band runs out after itself and the fill leaves the triangle through its tip.
const css = `
.la-square-play .la-square-play__fx-fill { opacity: 0; }
.la-square-play .la-square-play__fx-track { opacity: 0; stroke-linecap: butt; }
.la-square-play:hover .la-square-play__play, .la-square-play.la-on .la-square-play__play { animation: la-square-play-kick 1.25s both; }
.la-square-play:hover .la-square-play__fx-fill, .la-square-play.la-on .la-square-play__fx-fill { animation: la-square-play-run 1.25s both; }
.la-square-play:hover .la-square-play__fx-track, .la-square-play.la-on .la-square-play__fx-track { animation: la-square-play-track 1.25s both; }
@keyframes la-square-play-kick {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 27% { transform: translateX(1px); animation-timing-function: ease-in-out; }
  36%, 100% { transform: none; }
}
@keyframes la-square-play-run {
  0% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.3, .1, .7, .8); }
  20%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .9); }
  96% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; transform: translateX(9px); }
}
@keyframes la-square-play-track {
  0%, 25.9% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .5, .9); }
  66%, 70% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-square-play .la-square-play__play, .la-square-play .la-square-play__fx-fill, .la-square-play .la-square-play__fx-track { animation: none !important; } }
`

export function SquarePlayIcon({ size = 24, animate, className, ...props }: SquarePlayIconProps) {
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
      className={`la-square-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-square-play-inside-${uid}`} clipPathUnits="userSpaceOnUse">
          <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
        </clipPath>
      </defs>
      <g className="la-square-play__play">
        <g clipPath={`url(#la-square-play-inside-${uid})`}>
          <rect className="la-square-play__fx-fill" x="8" y="7" width="9" height="10" fill="currentColor" stroke="none" />
        </g>
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
      </g>
      <path className="la-square-play__fx-track" pathLength={1} d="M12 4.8h7.2v14.4H4.8V4.8z" strokeWidth={2.2} strokeLinejoin="miter" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquarePlayIcon
