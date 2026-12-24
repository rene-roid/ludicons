import { type SVGProps, useId } from 'react'

export interface GalleryHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swiped: a photo slides into the frame from the right, stays for a beat, and slides on out to the left; the edges of
// its neighbours are carried along a little each time.
const css = `
.la-gallery-horizontal .la-gallery-horizontal__fx-photo { opacity: 0; }
.la-gallery-horizontal:hover .la-gallery-horizontal__fx-photo, .la-gallery-horizontal.la-on .la-gallery-horizontal__fx-photo { animation: la-gallery-horizontal-photo 0.95s both; }
.la-gallery-horizontal:hover .la-gallery-horizontal__sides, .la-gallery-horizontal.la-on .la-gallery-horizontal__sides { animation: la-gallery-horizontal-sides 0.95s both; }
@keyframes la-gallery-horizontal-photo {
  0% { opacity: 0; transform: translate(12px, 0px); animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; transform: translate(12px, 0px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  33.68%, 58.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  93.68% { opacity: 1; transform: translate(-12px, 0px); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: translate(-12px, 0px); }
}
@keyframes la-gallery-horizontal-sides {
  0%, 15.79% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.74% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.95% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.79% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-horizontal .la-gallery-horizontal__fx-photo, .la-gallery-horizontal .la-gallery-horizontal__sides { animation: none !important; } }
`

export function GalleryHorizontalIcon({ size = 24, animate, className, ...props }: GalleryHorizontalIconProps) {
  const id = `la-gallery-horizontal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-gallery-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect x="6.6" y="3.6" width="10.8" height="16.8" rx="1.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        <g className="la-gallery-horizontal__fx-photo" fill="currentColor" stroke="none">
          <circle className="la-gallery-horizontal__fx-photo-pic" cx="13.5" cy="9" r="1.7" />
          <path className="la-gallery-horizontal__fx-photo-pic" d="M6.6 20.4v-6.2l4.2-2.4 6.6 4.2v4.4z" />
        </g>
      </g>
      <g className="la-gallery-horizontal__sides">
        <path d="M2 3v18" />
        <path d="M22 3v18" />
      </g>
      <rect width="12" height="18" x="6" y="3" rx="2" />
    </svg>
  )
}

export default GalleryHorizontalIcon
