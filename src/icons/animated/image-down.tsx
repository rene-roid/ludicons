import { type SVGProps, useId } from 'react'

export interface ImageDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the arrow is drawn up behind the ridge, then shoots down out of the mountain and stops hard, giving the
// picture a rigid 1px dip that knocks the sun down behind the mountain; then the sun rises again.
const css = `
.la-image-down:hover .la-image-down__picture, .la-image-down.la-on .la-image-down__picture { animation: la-image-down-dip 1.15s both; }
.la-image-down:hover .la-image-down__arrow, .la-image-down.la-on .la-image-down__arrow { animation: la-image-down-dive 1.15s both; }
.la-image-down:hover .la-image-down__sun, .la-image-down.la-on .la-image-down__sun { animation: la-image-down-day 1.15s both; }
@keyframes la-image-down-dip {
  0%, 38% { transform: none; animation-timing-function: steps(1, end); }
  38.1%, 46% { transform: translate(0px, 1px); animation-timing-function: ease-out; }
  56%, 100% { transform: none; }
}
@keyframes la-image-down-dive {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  24%, 27% { transform: translate(0px, -12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38%, 100% { transform: none; }
}
@keyframes la-image-down-day {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  55% { transform: translate(6px, 8.5px); animation-timing-function: steps(1, end); }
  60% { transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-down .la-image-down__picture, .la-image-down .la-image-down__arrow, .la-image-down .la-image-down__sun { animation: none !important; } }
`

export function ImageDownIcon({ size = 24, animate, className, ...props }: ImageDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-down-sky-${uid}`
  const landId = `la-image-down-land-${uid}`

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
      className={`la-image-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is out of sight behind the mountain and below the bottom of the picture */}
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="white" stroke="none" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21h15z" fill="black" stroke="none" />
        </mask>
        {/* the arrow comes out from under the ridge */}
        <clipPath id={landId}>
          <path d="M24 18 17.9 11.9a2 2 0 0 0-2.814.014L3 24h21z" />
        </clipPath>
      </defs>
      <g className="la-image-down__picture">
        <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
        <g mask={`url(#${skyId})`}>
          <circle className="la-image-down__sun" cx="9" cy="9" r="2" />
        </g>
      </g>
      <g clipPath={`url(#${landId})`}>
        <g className="la-image-down__arrow">
          <path d="m14 19 3 3v-5.5" />
          <path d="m17 22 3-3" />
        </g>
      </g>
    </svg>
  )
}

export default ImageDownIcon
