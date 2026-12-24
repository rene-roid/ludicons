import { type SVGProps, useId } from 'react'

export interface ImagePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The picture plays: the triangle fills up solid and gives a small kick, and the picture starts to move, its sun
// running across the sky, out on the right and in again from the left; then the fill leaves the triangle through
// its tip.
const css = `
.la-image-play .la-image-play__fx-fill { opacity: 0; }
.la-image-play:hover .la-image-play__play, .la-image-play.la-on .la-image-play__play { animation: la-image-play-play 1.05s both; }
.la-image-play:hover .la-image-play__fx-fill, .la-image-play.la-on .la-image-play__fx-fill { animation: la-image-play-fill 1.05s both; }
.la-image-play:hover .la-image-play__sun, .la-image-play.la-on .la-image-play__sun { animation: la-image-play-sun 1.05s both; }
@keyframes la-image-play-play {
  0%, 17.14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.76% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71%, 100% { transform: none; }
}
@keyframes la-image-play-fill {
  0% { opacity: 1; transform: translateX(-9px); animation-timing-function: cubic-bezier(.3, .1, .7, .8); }
  20%, 62.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; transform: translateX(9px); animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; transform: translateX(9px); }
}
@keyframes la-image-play-sun {
  0%, 20.95% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  45.71% { transform: translateX(14.4px); animation-timing-function: steps(1, end); }
  45.81% { transform: translateX(-8.4px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-play .la-image-play__play, .la-image-play .la-image-play__fx-fill, .la-image-play .la-image-play__sun { animation: none !important; } }
`

export function ImagePlayIcon({ size = 24, animate, className, ...props }: ImagePlayIconProps) {
  const id = `la-image-play-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <clipPath id={`${id}-inside`}>
          <path d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
        </clipPath>
        <clipPath id={`${id}-sky`}>
          <rect x="3" y="3" width="18" height="18" />
        </clipPath>
      </defs>
      <g className="la-image-play__play">
        <g clipPath={`url(#${id}-inside)`}>
          <rect className="la-image-play__fx-fill" x="14" y="13" width="9" height="10" fill="currentColor" stroke="none" />
        </g>
        <path d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
      </g>
      <path d="M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
      <path d="m6 21 5-5" />
      <g clipPath={`url(#${id}-sky)`}>
        <circle className="la-image-play__sun" cx="9" cy="9" r="2" />
      </g>
    </svg>
  )
}

export default ImagePlayIcon
