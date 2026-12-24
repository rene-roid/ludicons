import { type SVGProps, useId } from 'react'

export interface ImageExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something is wrong with this image: the sun and the mountain sink out of the frame, and the exclamation mark
// comes out of its corner and stands large in the empty picture; it holds there, goes back, and the picture
// comes up again.
const css = `
.la-image-exclamation-point .la-image-exclamation-point__mark { transform-box: view-box; transform-origin: 21px 17px; }
.la-image-exclamation-point:hover .la-image-exclamation-point__hill, .la-image-exclamation-point.la-on .la-image-exclamation-point__hill { animation: la-image-exclamation-point-hill 1.05s both; }
.la-image-exclamation-point:hover .la-image-exclamation-point__sun, .la-image-exclamation-point.la-on .la-image-exclamation-point__sun { animation: la-image-exclamation-point-sun 1.05s both; }
.la-image-exclamation-point:hover .la-image-exclamation-point__mark, .la-image-exclamation-point.la-on .la-image-exclamation-point__mark { animation: la-image-exclamation-point-mark 1.05s both; }
@keyframes la-image-exclamation-point-hill {
  0%, 1.9% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 65.71% { transform: translate(0px, 11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.52%, 100% { transform: none; }
}
@keyframes la-image-exclamation-point-sun {
  0%, 5.71% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.76%, 70.48% { transform: translate(0px, 15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-image-exclamation-point-mark {
  0%, 12.38% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  20% { transform: translate(-1.6px, -3.6px) scale(1.12); animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  38.1%, 60% { transform: translate(-9px, -5px) scale(1.5); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  71.43% { transform: translate(-1.6px, -3.6px) scale(1.12); animation-timing-function: cubic-bezier(.2, .5, .3, 1); }
  82.86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-exclamation-point .la-image-exclamation-point__hill, .la-image-exclamation-point .la-image-exclamation-point__sun, .la-image-exclamation-point .la-image-exclamation-point__mark { animation: none !important; } }
`

export function ImageExclamationPointIcon({ size = 24, animate, className, ...props }: ImageExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-image-exclamation-point-frame-${uid}`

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
      className={`la-image-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <path d="M3 3h18v7h-1v11H3z" />
        </clipPath>
      </defs>
      <path d="M16.99 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
      <g clipPath={`url(#${frameId})`}>
        <path className="la-image-exclamation-point__hill" d="M17.286 11.49a2 2 0 0 0-2.2.424L6 21" />
        <circle className="la-image-exclamation-point__sun" cx="9" cy="9" r="2" />
      </g>
      <g className="la-image-exclamation-point__mark">
        <path d="M20.99 13v4" />
        <path d="M20.99 21H21" />
      </g>
    </svg>
  )
}

export default ImageExclamationPointIcon
