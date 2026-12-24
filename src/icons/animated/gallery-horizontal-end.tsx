import { type SVGProps, useId } from 'react'

export interface GalleryHorizontalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swiped: a photo slides into the front frame from the right, stays for a beat, and slides on out to the left; the
// cards behind are carried along a little each time.
const css = `
.la-gallery-horizontal-end .la-gallery-horizontal-end__fx-photo { opacity: 0; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-photo, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-photo { animation: la-gallery-horizontal-end-photo 0.95s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__cards, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__cards { animation: la-gallery-horizontal-end-cards 0.95s both; }
@keyframes la-gallery-horizontal-end-photo {
  0% { opacity: 0; transform: translate(12px, 0px); animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; transform: translate(12px, 0px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  33.68%, 58.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  93.68% { opacity: 1; transform: translate(-12px, 0px); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: translate(-12px, 0px); }
}
@keyframes la-gallery-horizontal-end-cards {
  0%, 15.79% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.74% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.95% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.79% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-photo, .la-gallery-horizontal-end .la-gallery-horizontal-end__cards { animation: none !important; } }
`

export function GalleryHorizontalEndIcon({ size = 24, animate, className, ...props }: GalleryHorizontalEndIconProps) {
  const id = `la-gallery-horizontal-end-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-gallery-horizontal-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect x="10.6" y="3.6" width="10.8" height="16.8" rx="1.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        <g className="la-gallery-horizontal-end__fx-photo" fill="currentColor" stroke="none">
          <g transform="translate(4 0)">
            <circle className="la-gallery-horizontal-end__fx-photo-pic" cx="13.5" cy="9" r="1.7" />
            <path className="la-gallery-horizontal-end__fx-photo-pic" d="M6.6 20.4v-6.2l4.2-2.4 6.6 4.2v4.4z" />
          </g>
        </g>
      </g>
      <g className="la-gallery-horizontal-end__cards">
        <path d="M2 7v10" />
        <path d="M6 5v14" />
      </g>
      <rect width="12" height="18" x="10" y="3" rx="2" />
    </svg>
  )
}

export default GalleryHorizontalEndIcon
