import { type SVGProps, useId } from 'react'

export interface GalleryThumbnailsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Browsing: two photos slide through the big frame one after the other, hills and then a sunset over the sea, while
// the thumbnail of each one stands out below.
const css = `
.la-gallery-thumbnails .la-gallery-thumbnails__fx-reel { opacity: 0; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-reel, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-reel { animation: la-gallery-thumbnails-reel 1.1s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__thumb-2, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__thumb-2 { animation: la-gallery-thumbnails-thumb-2 1.1s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__thumb-3, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__thumb-3 { animation: la-gallery-thumbnails-thumb-3 1.1s both; }
@keyframes la-gallery-thumbnails-reel {
  0% { opacity: 0; transform: translateX(0px); animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; transform: translateX(0px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24.55%, 38.18% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  60.91%, 72.73% { opacity: 1; transform: translateX(-34px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95.45% { opacity: 1; transform: translateX(-51px); animation-timing-function: steps(1, end); }
  95.64%, 100% { opacity: 0; transform: translateX(-51px); }
}
@keyframes la-gallery-thumbnails-thumb-2 {
  0%, 5.45% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.64%, 40% { stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { stroke-width: 2px; }
}
@keyframes la-gallery-thumbnails-thumb-3 {
  0%, 40.91% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.09%, 75.45% { stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.45%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-thumbnails .la-gallery-thumbnails__fx-reel, .la-gallery-thumbnails .la-gallery-thumbnails__thumb-2, .la-gallery-thumbnails .la-gallery-thumbnails__thumb-3 { animation: none !important; } }
`

export function GalleryThumbnailsIcon({ size = 24, animate, className, ...props }: GalleryThumbnailsIconProps) {
  const id = `la-gallery-thumbnails-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-gallery-thumbnails${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect x="3.6" y="3.6" width="16.8" height="12.8" rx="1.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        <g className="la-gallery-thumbnails__fx-reel" fill="currentColor" stroke="none">
          <g transform="translate(17 -1)">
            <circle className="la-gallery-thumbnails__fx-reel-pic" cx="15.4" cy="10.5" r="1.7" />
            <path className="la-gallery-thumbnails__fx-reel-pic" d="M3.6 17.4v-5l5-2.6 4.6 4.6 2-1.5 5.2 2.7v1.8z" />
          </g>
          <path className="la-gallery-thumbnails__fx-reel-pic" transform="translate(34 0)" d="M3.6 16.4v-4h16.8v4zM7.6 11.2a4.4 4.4 0 0 1 8.8 0z" />
        </g>
      </g>
      <rect width="18" height="14" x="3" y="3" rx="2" />
      <path d="M4 21h1" />
      <path className="la-gallery-thumbnails__thumb-2" d="M9 21h1" />
      <path className="la-gallery-thumbnails__thumb-3" d="M14 21h1" />
      <path d="M19 21h1" />
    </svg>
  )
}

export default GalleryThumbnailsIcon
