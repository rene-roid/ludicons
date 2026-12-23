import { useId, type SVGProps } from 'react'

export interface RectangleHorizontalPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Now playing: the triangle fills up solid from its flat side to its tip, as play does, and gives a kick the way it points; then the
// progress runs clockwise all round the inside of the wide screen in a thick band. Once it is round, the band runs out
// after itself and the fill leaves the triangle through its tip.
const css = `
.la-rectangle-horizontal-play .la-rectangle-horizontal-play__fx-fill { opacity: 0; }
.la-rectangle-horizontal-play .la-rectangle-horizontal-play__fx-track { opacity: 0; stroke-linecap: butt; }
.la-rectangle-horizontal-play:hover .la-rectangle-horizontal-play__play, .la-rectangle-horizontal-play.la-on .la-rectangle-horizontal-play__play { animation: la-rectangle-horizontal-play-play 1.25s both; }
.la-rectangle-horizontal-play:hover .la-rectangle-horizontal-play__fx-fill, .la-rectangle-horizontal-play.la-on .la-rectangle-horizontal-play__fx-fill { animation: la-rectangle-horizontal-play-fx-fill 1.25s both; }
.la-rectangle-horizontal-play:hover .la-rectangle-horizontal-play__fx-track, .la-rectangle-horizontal-play.la-on .la-rectangle-horizontal-play__fx-track { animation: la-rectangle-horizontal-play-fx-track 1.25s both; }
@keyframes la-rectangle-horizontal-play-play {
  0% { transform: none; animation-timing-function: steps(1, end); }
  18.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.4% { transform: translateX(1.6px); animation-timing-function: steps(1, end); }
  27.2% { transform: translateX(1.6px); animation-timing-function: ease-in-out; }
  36% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-rectangle-horizontal-play-fx-fill {
  0% { opacity: 1; transform: translateX(-7px); animation-timing-function: steps(1, end); }
  0% { opacity: 1; transform: translateX(-7px); animation-timing-function: cubic-bezier(.3, .1, .7, .8); }
  20% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .9); }
  96% { opacity: 1; transform: translateX(7px); animation-timing-function: steps(1, end); }
  96.8% { opacity: 0; transform: translateX(7px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateX(7px); }
}
@keyframes la-rectangle-horizontal-play-fx-track {
  0% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .5, .9); }
  66% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  96.8% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal-play .la-rectangle-horizontal-play__play, .la-rectangle-horizontal-play .la-rectangle-horizontal-play__fx-fill, .la-rectangle-horizontal-play .la-rectangle-horizontal-play__fx-track { animation: none !important; } }
`

export function RectangleHorizontalPlayIcon({ size = 24, animate, className, ...props }: RectangleHorizontalPlayIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-rectangle-horizontal-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-rectangle-horizontal-play-inside-${id}`} clipPathUnits="userSpaceOnUse">
          <path d="M15.033 11.44a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56V9.648a.65.65 0 0 1 .967-.56z" />
        </clipPath>
      </defs>
      <g className="la-rectangle-horizontal-play__play">
        <g clipPath={`url(#la-rectangle-horizontal-play-inside-${id})`}>
          <rect className="la-rectangle-horizontal-play__fx-fill" x="9" y="8" width="7" height="8" fill="currentColor" stroke="none" />
        </g>
        <path d="M15.033 11.44a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56V9.648a.65.65 0 0 1 .967-.56z" />
      </g>
      <path className="la-rectangle-horizontal-play__fx-track" pathLength={1} d="M12 6.8h8.2v10.4H3.8V6.8z" strokeWidth={2.2} strokeLinejoin="miter" />
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default RectangleHorizontalPlayIcon
