import { type SVGProps, useId } from 'react'

export interface ImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day in the picture: the sun crosses the sky in an arc and sets behind the summit, then a new day breaks and it
// rises again on the left, from behind the foot of the mountain up into its place.
const css = `
.la-image:hover .la-image__sun, .la-image.la-on .la-image__sun { animation: la-image-day 1.15s both; }
@keyframes la-image-day {
  0% { transform: none; animation-timing-function: linear; }
  4.4% { transform: translate(0.63px, -0.22px); animation-timing-function: linear; }
  8.8% { transform: translate(1.36px, -0.47px); animation-timing-function: linear; }
  13.2% { transform: translate(2.16px, -0.7px); animation-timing-function: linear; }
  17.6% { transform: translate(3.01px, -0.86px); animation-timing-function: linear; }
  22% { transform: translate(3.89px, -0.85px); animation-timing-function: linear; }
  26.4% { transform: translate(4.75px, -0.51px); animation-timing-function: linear; }
  30.8% { transform: translate(5.54px, 0.36px); animation-timing-function: linear; }
  35.2% { transform: translate(6.19px, 2.01px); animation-timing-function: linear; }
  39.6% { transform: translate(6.64px, 4.67px); animation-timing-function: linear; }
  44% { transform: translate(6.8px, 8.5px); animation-timing-function: steps(1, end); }
  50% { transform: translate(2px, 13px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image .la-image__sun { animation: none !important; } }
`

export function ImageIcon({ size = 24, animate, className, ...props }: ImageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-sky-${uid}`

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
      className={`la-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <g mask={`url(#${skyId})`}>
        <circle className="la-image__sun" cx="9" cy="9" r="2" />
      </g>
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  )
}

export default ImageIcon
