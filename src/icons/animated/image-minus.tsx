import { type SVGProps, useId } from 'react'

export interface ImageMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken out: the minus draws back, jabs down into the picture and pokes the sun, which drops straight out of the sky,
// behind the slope and out of the picture; the minus goes back to its corner and a new sun comes up.
const css = `
.la-image-minus:hover .la-image-minus__minus, .la-image-minus.la-on .la-image-minus__minus { animation: la-image-minus-jab 1.1s both; }
.la-image-minus:hover .la-image-minus__sun, .la-image-minus.la-on .la-image-minus__sun { animation: la-image-minus-drop 1.1s both; }
@keyframes la-image-minus-jab {
  0% { transform: none; animation-timing-function: ease-out; }
  14% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 38% { transform: translate(-3.4px, 3.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-image-minus-drop {
  0%, 27% { transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .7); }
  50% { transform: translate(0px, 15.4px); animation-timing-function: steps(1, end); }
  54% { transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-minus .la-image-minus__minus, .la-image-minus .la-image-minus__sun { animation: none !important; } }
`

export function ImageMinusIcon({ size = 24, animate, className, ...props }: ImageMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-minus-sky-${uid}`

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
      className={`la-image-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is out of sight behind the mountain and below the bottom of the picture */}
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="white" stroke="none" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21h15z" fill="black" stroke="none" />
        </mask>
      </defs>
      <path d="M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
      <g mask={`url(#${skyId})`}>
        <circle className="la-image-minus__sun" cx="9" cy="9" r="2" />
      </g>
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      <line className="la-image-minus__minus" x1="16" x2="22" y1="5" y2="5" />
    </svg>
  )
}

export default ImageMinusIcon
