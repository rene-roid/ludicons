import { useId, type SVGProps } from 'react'

export interface CircleFadingPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, now playing: the fading ring whirls once round like a loader while the triangle fills up solid; as it stops, play kicks the way
// it points and the progress runs clockwise all round the inside of the ring in a thick band, as in circle-play. Then the band
// runs out after itself and the fill leaves through the tip.
const css = `
.la-circle-fading-play .la-circle-fading-play__fx-fill { opacity: 0; }
.la-circle-fading-play .la-circle-fading-play__fx-track { opacity: 0; stroke-linecap: butt; }
.la-circle-fading-play .la-circle-fading-play__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-play:hover .la-circle-fading-play__play, .la-circle-fading-play.la-on .la-circle-fading-play__play { animation: la-circle-fading-play-play 1.45s both; }
.la-circle-fading-play:hover .la-circle-fading-play__fx-fill, .la-circle-fading-play.la-on .la-circle-fading-play__fx-fill { animation: la-circle-fading-play-fx-fill 1.45s both; }
.la-circle-fading-play:hover .la-circle-fading-play__fx-track, .la-circle-fading-play.la-on .la-circle-fading-play__fx-track { animation: la-circle-fading-play-fx-track 1.45s both; }
.la-circle-fading-play:hover .la-circle-fading-play__ring, .la-circle-fading-play.la-on .la-circle-fading-play__ring { animation: la-circle-fading-play-ring 1.45s both; }
@keyframes la-circle-fading-play-play {
  0% { transform: none; animation-timing-function: steps(1, end); }
  31.03% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.21% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  38.62% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  46.21% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-circle-fading-play-fx-fill {
  0% { opacity: 1; transform: translateX(-9px); animation-timing-function: steps(1, end); }
  4.14% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.3, .1, .7, .8); }
  32.41% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .9); }
  96.55% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  97.24% { opacity: 0; transform: translateX(9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateX(9px); }
}
@keyframes la-circle-fading-play-fx-track {
  0% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  38.62% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .5, .9); }
  68.97% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  72.41% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96.55% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  97.24% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; }
}
@keyframes la-circle-fading-play-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  34.48% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  34.55% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-play .la-circle-fading-play__play, .la-circle-fading-play .la-circle-fading-play__fx-fill, .la-circle-fading-play .la-circle-fading-play__fx-track, .la-circle-fading-play .la-circle-fading-play__ring { animation: none !important; } }
`

export function CircleFadingPlayIcon({ size = 24, animate, className, ...props }: CircleFadingPlayIconProps) {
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
      className={`la-circle-fading-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-circle-fading-play-inside-${id}`} clipPathUnits="userSpaceOnUse">
          <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
        </clipPath>
      </defs>
      <g className="la-circle-fading-play__play">
        <g clipPath={`url(#la-circle-fading-play-inside-${id})`}>
          <rect className="la-circle-fading-play__fx-fill" x="8" y="7" width="9" height="10" fill="currentColor" stroke="none" />
        </g>
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
      </g>
      <path className="la-circle-fading-play__fx-track" pathLength={1} d="M12 4a8 8 0 0 1 0 16 8 8 0 0 1 0-16" strokeWidth={2.4} />
      <g className="la-circle-fading-play__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
    </svg>
  )
}

export default CircleFadingPlayIcon
