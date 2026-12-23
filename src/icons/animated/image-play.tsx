import { useId, type SVGProps } from 'react'

export interface ImagePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The picture plays: the triangle fills up solid and gives a kick, as play does, and the picture starts to move: its sun runs across the
// sky, out on the right and in again from the left, while the progress runs clockwise round the inside of the frame in a
// thick band. Then the band runs out after itself and the fill leaves the triangle through its tip.
const css = `
.la-image-play .la-image-play__fx-fill { opacity: 0; }
.la-image-play .la-image-play__fx-track { opacity: 0; stroke-linecap: butt; }
.la-image-play:hover .la-image-play__play, .la-image-play.la-on .la-image-play__play { animation: la-image-play-play 1.3s both; }
.la-image-play:hover .la-image-play__fx-fill, .la-image-play.la-on .la-image-play__fx-fill { animation: la-image-play-fx-fill 1.3s both; }
.la-image-play:hover .la-image-play__fx-track, .la-image-play.la-on .la-image-play__fx-track { animation: la-image-play-fx-track 1.3s both; }
.la-image-play:hover .la-image-play__sun, .la-image-play.la-on .la-image-play__sun { animation: la-image-play-sun 1.3s both; }
@keyframes la-image-play-play {
  0% { transform: none; animation-timing-function: steps(1, end); }
  17.69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.46% { transform: translateX(1px); animation-timing-function: steps(1, end); }
  26.15% { transform: translateX(1px); animation-timing-function: ease-in-out; }
  34.62% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-image-play-fx-fill {
  0% { opacity: 1; transform: translateX(-9px); animation-timing-function: steps(1, end); }
  0% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.3, .1, .7, .8); }
  19.23% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  69.23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, .9); }
  96.15% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  96.92% { opacity: 0; transform: translateX(9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateX(9px); }
}
@keyframes la-image-play-fx-track {
  0% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .5, .9); }
  63.46% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.23% { opacity: 1; stroke-dasharray: 1.03 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  96.15% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  96.92% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.03; }
}
@keyframes la-image-play-sun {
  0% { transform: none; animation-timing-function: steps(1, end); }
  25% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  43.85% { transform: translateX(14.4px); animation-timing-function: steps(1, end); }
  43.92% { transform: translateX(-8.4px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  66.15% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-play .la-image-play__play, .la-image-play .la-image-play__fx-fill, .la-image-play .la-image-play__fx-track, .la-image-play .la-image-play__sun { animation: none !important; } }
`

export function ImagePlayIcon({ size = 24, animate, className, ...props }: ImagePlayIconProps) {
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
      className={`la-image-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-image-play-inside-${id}`} clipPathUnits="userSpaceOnUse">
          <path d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
        </clipPath>
        <clipPath id={`la-image-play-sky-${id}`}>
          <rect x="3" y="3" width="18" height="18" />
        </clipPath>
      </defs>
      <g className="la-image-play__play">
        <g clipPath={`url(#la-image-play-inside-${id})`}>
          <rect className="la-image-play__fx-fill" x="14" y="13" width="9" height="10" fill="currentColor" stroke="none" />
        </g>
        <path d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
      </g>
      <path className="la-image-play__fx-track" pathLength={1} d="M4.5 18.5V4.5H19.5V12.17" strokeWidth={1.6} strokeLinejoin="miter" />
      <path d="M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
      <path d="m6 21 5-5" />
      <g clipPath={`url(#la-image-play-sky-${id})`}>
        <circle className="la-image-play__sun" cx="9" cy="9" r="2" />
      </g>
    </svg>
  )
}

export default ImagePlayIcon
