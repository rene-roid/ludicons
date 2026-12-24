import { type SVGProps, useId } from 'react'

export interface GalleryVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicking through the album: one photo after another is swiped up through the frame, the hills, a heart, a smiling
// face, until the next one is an empty frame again.
const css = `
.la-gallery-vertical .la-gallery-vertical__fx-photos { opacity: 0; }
.la-gallery-vertical:hover .la-gallery-vertical__fx-photos-film, .la-gallery-vertical.la-on .la-gallery-vertical__fx-photos-film { animation: la-gallery-vertical-film 1.26s both; }
.la-gallery-vertical:hover .la-gallery-vertical__fx-photos, .la-gallery-vertical.la-on .la-gallery-vertical__fx-photos { animation: la-gallery-vertical-photos-show 1.26s both; }
@keyframes la-gallery-vertical-film {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(0px, -12.4px); animation-timing-function: linear; }
  28.57% { transform: translate(0px, -12.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.48% { transform: translate(0px, -24.8px); animation-timing-function: linear; }
  52.38% { transform: translate(0px, -24.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.29% { transform: translate(0px, -37.2px); animation-timing-function: linear; }
  76.19% { transform: translate(0px, -37.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.1%, 100% { transform: translate(0px, -49.6px); }
}
@keyframes la-gallery-vertical-photos-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.37% { opacity: 1; animation-timing-function: steps(1, end); }
  89.68%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-vertical .la-gallery-vertical__fx-photos-film, .la-gallery-vertical .la-gallery-vertical__fx-photos { animation: none !important; } }
`

export function GalleryVerticalIcon({ size = 24, animate, className, ...props }: GalleryVerticalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-gallery-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-gallery-vertical-frame-${uid}`}>
          <rect x="3.6" y="6.6" width="16.8" height="10.8" rx="1.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-gallery-vertical-frame-${uid})`}>
        <g className="la-gallery-vertical__fx-photos" fill="currentColor" stroke="none">
          <g className="la-gallery-vertical__fx-photos-film">
            <g transform="translate(12 24.4)">
              <circle className="la-gallery-vertical__fx-photos-pic" cx="3.4" cy="-1.5" r="1.7" />
              <path className="la-gallery-vertical__fx-photos-pic" d="M-8.4 5.4V.4L-3.4-2.2 1.2 2.4 3.2 .9 8.4 3.6V5.4z" />
            </g>
            <g transform="translate(12 36.8)">
              <path className="la-gallery-vertical__fx-photos-pic" fillRule="evenodd" d="M-8.4 -5.4H8.4V5.4H-8.4zM0 3.5 -2.9.5A1.9 1.9 0 0 1 0-1.9 1.9 1.9 0 0 1 2.9.5z" />
            </g>
            <g transform="translate(12 49.2)">
              <path className="la-gallery-vertical__fx-photos-pic" fill="none" stroke="currentColor" d="M-1.9-1.7v.2M1.9-1.7v.2M-2.3 1.5c1.2 1.5 3.4 1.5 4.6 0" />
            </g>
          </g>
        </g>
      </g>
      <rect width="18" height="12" x="3" y="6" rx="2" />
      <path d="M3 2h18" />
      <path d="M3 22h18" />
    </svg>
  )
}

export default GalleryVerticalIcon
