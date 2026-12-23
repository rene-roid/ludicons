import type { SVGProps } from 'react'

export interface GalleryThumbnailsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Another thumbnail is picked: the big picture shrinks down into the first thumbnail, then the last thumbnail opens
// up into the big picture. Both boxes change size, not scale, so the lines stay the same width.
const css = `
.la-gallery-thumbnails .la-gallery-thumbnails__fx-next { opacity: 0; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__picture, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__picture { animation: la-gallery-thumbnails-close 1.1s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-next, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-next { animation: la-gallery-thumbnails-open 1.1s both; }
@keyframes la-gallery-thumbnails-close {
  0% { x: 3px; y: 3px; width: 18px; height: 14px; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  36%, 99.9% { x: 4px; y: 21px; width: 1px; height: 0.01px; animation-timing-function: steps(1, end); }
  100% { x: 3px; y: 3px; width: 18px; height: 14px; }
}
@keyframes la-gallery-thumbnails-open {
  0% { opacity: 0; x: 19px; y: 21px; width: 1px; height: 0.01px; animation-timing-function: steps(1, end); }
  34% { opacity: 1; x: 19px; y: 21px; width: 1px; height: 0.01px; animation-timing-function: cubic-bezier(.4, .3, .3, 1); }
  86%, 99.9% { opacity: 1; x: 3px; y: 3px; width: 18px; height: 14px; animation-timing-function: steps(1, end); }
  100% { opacity: 0; x: 3px; y: 3px; width: 18px; height: 14px; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-thumbnails .la-gallery-thumbnails__picture, .la-gallery-thumbnails .la-gallery-thumbnails__fx-next { animation: none !important; } }
`

export function GalleryThumbnailsIcon({ size = 24, animate, className, ...props }: GalleryThumbnailsIconProps) {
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
      <rect className="la-gallery-thumbnails__picture" width="18" height="14" x="3" y="3" rx="2" />
      {/* the picture that opens out of the last thumbnail */}
      <rect className="la-gallery-thumbnails__fx-next" width="1" height=".01" x="19" y="21" rx="2" />
      <path d="M4 21h1" />
      <path d="M9 21h1" />
      <path d="M14 21h1" />
      <path d="M19 21h1" />
    </svg>
  )
}

export default GalleryThumbnailsIcon
