import { type SVGProps, useId } from 'react'

export interface ImagePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A picture is added: the sun and then the mountain sink out of the frame, the plus winds back and clicks round a
// quarter turn, and that pushes the mountain up out of the ground again with the sun popping up after it.
const css = `
.la-image-plus .la-image-plus__plus { transform-box: view-box; transform-origin: 19px 5px; }
.la-image-plus:hover .la-image-plus__hill, .la-image-plus.la-on .la-image-plus__hill,
.la-image-plus:hover .la-image-plus__shade, .la-image-plus.la-on .la-image-plus__shade { animation: la-image-plus-hill 1.15s both; }
.la-image-plus:hover .la-image-plus__sun, .la-image-plus.la-on .la-image-plus__sun { animation: la-image-plus-sun 1.15s both; }
.la-image-plus:hover .la-image-plus__plus, .la-image-plus.la-on .la-image-plus__plus { animation: la-image-plus-click 1.15s both; }
@keyframes la-image-plus-hill {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  30%, 46% { transform: translate(0px, 11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-image-plus-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26%, 54% { transform: translate(0px, 15.4px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-image-plus-click {
  0%, 12% { transform: none; animation-timing-function: ease-in-out; }
  34% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 99.9% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-plus .la-image-plus__hill, .la-image-plus .la-image-plus__shade, .la-image-plus .la-image-plus__sun, .la-image-plus .la-image-plus__plus { animation: none !important; } }
`

export function ImagePlusIcon({ size = 24, animate, className, ...props }: ImagePlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-plus-sky-${uid}`
  const groundId = `la-image-plus-ground-${uid}`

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
      className={`la-image-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is out of sight behind the mountain and below the bottom of the picture */}
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="white" stroke="none" />
          <path className="la-image-plus__shade" d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21h15z" fill="black" stroke="none" />
        </mask>
        <clipPath id={groundId}>
          <rect x="3" y="3" width="19" height="18" />
        </clipPath>
      </defs>
      <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
      <g mask={`url(#${skyId})`}>
        <circle className="la-image-plus__sun" cx="9" cy="9" r="2" />
      </g>
      <g clipPath={`url(#${groundId})`}>
        <path className="la-image-plus__hill" d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </g>
      <g className="la-image-plus__plus">
        <path d="M16 5h6" />
        <path d="M19 2v6" />
      </g>
    </svg>
  )
}

export default ImagePlusIcon
