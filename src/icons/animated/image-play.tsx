import { type SVGProps, useId } from 'react'

export interface ImagePlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The picture plays: the triangle is cocked back and kicks forward, and the sun runs across the sky, out behind the
// right side of the picture and in again from the left, and slows down into its place.
const css = `
.la-image-play .la-image-play__play { transform-box: view-box; transform-origin: 15px 18.5px; }
.la-image-play:hover .la-image-play__play, .la-image-play.la-on .la-image-play__play { animation: la-image-play-kick 1.1s both; }
.la-image-play:hover .la-image-play__sun, .la-image-play.la-on .la-image-play__sun { animation: la-image-play-run 1.1s both; }
@keyframes la-image-play-kick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 25% { transform: translateX(-1.4px) scaleX(.84); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 44% { transform: translateX(1px); animation-timing-function: ease-in-out; }
  66%, 100% { transform: none; }
}
@keyframes la-image-play-run {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  58% { transform: translate(15.4px, 0px); animation-timing-function: steps(1, end); }
  58.1% { transform: translate(-9.4px, 0px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-play .la-image-play__play, .la-image-play .la-image-play__sun { animation: none !important; } }
`

export function ImagePlayIcon({ size = 24, animate, className, ...props }: ImagePlayIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-play-sky-${uid}`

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
        {/* the sky is a window: the sun leaves behind one side of the picture and comes in from the other */}
        <clipPath id={skyId}>
          <rect x="3" y="3" width="18" height="18" />
        </clipPath>
      </defs>
      <path d="M21 12.17V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
      <path d="m6 21 5-5" />
      <g clipPath={`url(#${skyId})`}>
        <circle className="la-image-play__sun" cx="9" cy="9" r="2" />
      </g>
      <path className="la-image-play__play" d="M15 15.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z" />
    </svg>
  )
}

export default ImagePlayIcon
