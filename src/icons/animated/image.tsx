import { type SVGProps, useId } from 'react'

export interface ImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The view from the train window: the picture looks back a little, then sweeps along the range. The mountain runs out of
// the left side in front of the far-off sun, and the next one glides in from the right and stops in its place.
const css = `
.la-image .la-image__fx-range { opacity: 0; }
.la-image:hover .la-image__fx-range, .la-image.la-on .la-image__fx-range { animation: la-image-show 1.1s steps(1, end) both, la-image-pan 1.1s both; }
.la-image:hover .la-image__hill, .la-image.la-on .la-image__hill { animation: la-image-hide 1.1s steps(1, end) both; }
.la-image:hover .la-image__shade, .la-image.la-on .la-image__shade { animation: la-image-pan 1.1s both; }
@keyframes la-image-show { 0%, 99.8% { opacity: 1; } 99.9%, 100% { opacity: 0; } }
@keyframes la-image-hide { 0%, 99.8% { opacity: 0; } 99.9%, 100% { opacity: 1; } }
@keyframes la-image-pan {
  0% { transform: translateX(24px); animation-timing-function: ease-in-out; }
  14% { transform: translateX(25.8px); animation-timing-function: cubic-bezier(.35, 0, .4, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image .la-image__fx-range, .la-image .la-image__hill, .la-image .la-image__shade { animation: none !important; } }
`

export function ImageIcon({ size = 24, animate, className, ...props }: ImageIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-sky-${uid}`
  const viewId = `la-image-view-${uid}`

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
        {/* the sun is far away: the mountains pass in front of it */}
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-image__shade" d="M-18 21l9.086-9.086a2 2 0 0 1 2.828 0L3 21h3l9.086-9.086a2 2 0 0 1 2.828 0L27 21z" fill="black" stroke="none" />
        </mask>
        <clipPath id={viewId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <g mask={`url(#${skyId})`}>
        <circle cx="9" cy="9" r="2" />
      </g>
      <path className="la-image__hill" d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      <g clipPath={`url(#${viewId})`}>
        <path className="la-image__fx-range" d="M-18 21l9.086-9.086a2 2 0 0 1 2.828 0L3 21h3l9.086-9.086a2 2 0 0 1 2.828 0L27 21" />
      </g>
    </svg>
  )
}

export default ImageIcon
