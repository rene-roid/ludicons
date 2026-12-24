import { type SVGProps, useId } from 'react'

export interface GalleryVerticalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swiped: a photo slides into the front frame from below, stays for a beat, and slides on out at the top; the cards
// behind are carried along a little each time.
const css = `
.la-gallery-vertical-end .la-gallery-vertical-end__fx-photo { opacity: 0; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-photo, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-photo { animation: la-gallery-vertical-end-photo 0.95s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__cards, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__cards { animation: la-gallery-vertical-end-cards 0.95s both; }
@keyframes la-gallery-vertical-end-photo {
  0% { opacity: 0; transform: translate(0px, 12px); animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  33.68%, 58.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  93.68% { opacity: 1; transform: translate(0px, -12px); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: translate(0px, -12px); }
}
@keyframes la-gallery-vertical-end-cards {
  0%, 15.79% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.74% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.95% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.79% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-vertical-end .la-gallery-vertical-end__fx-photo, .la-gallery-vertical-end .la-gallery-vertical-end__cards { animation: none !important; } }
`

export function GalleryVerticalEndIcon({ size = 24, animate, className, ...props }: GalleryVerticalEndIconProps) {
  const id = `la-gallery-vertical-end-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-gallery-vertical-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect x="3.6" y="10.6" width="16.8" height="10.8" rx="1.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        <g className="la-gallery-vertical-end__fx-photo" fill="currentColor" stroke="none">
          <circle className="la-gallery-vertical-end__fx-photo-pic" cx="15.4" cy="14.5" r="1.7" />
          <path className="la-gallery-vertical-end__fx-photo-pic" d="M3.6 21.4v-5l5-2.6 4.6 4.6 2-1.5 5.2 2.7v1.8z" />
        </g>
      </g>
      <g className="la-gallery-vertical-end__cards">
        <path d="M7 2h10" />
        <path d="M5 6h14" />
      </g>
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </svg>
  )
}

export default GalleryVerticalEndIcon
