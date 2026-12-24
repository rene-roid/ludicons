import { type SVGProps, useId } from 'react'

export interface GalleryHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicking through the album: one photo after another is swiped across through the frame, the hills, a heart, a
// smiling face, until the next one is an empty frame again.
const css = `
.la-gallery-horizontal .la-gallery-horizontal__fx-photos { opacity: 0; }
.la-gallery-horizontal:hover .la-gallery-horizontal__fx-photos-film, .la-gallery-horizontal.la-on .la-gallery-horizontal__fx-photos-film { animation: la-gallery-horizontal-film 1.26s both; }
.la-gallery-horizontal:hover .la-gallery-horizontal__fx-photos, .la-gallery-horizontal.la-on .la-gallery-horizontal__fx-photos { animation: la-gallery-horizontal-photos-show 1.26s both; }
@keyframes la-gallery-horizontal-film {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(-12.4px, 0px); animation-timing-function: linear; }
  28.57% { transform: translate(-12.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.48% { transform: translate(-24.8px, 0px); animation-timing-function: linear; }
  52.38% { transform: translate(-24.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.29% { transform: translate(-37.2px, 0px); animation-timing-function: linear; }
  76.19% { transform: translate(-37.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.1%, 100% { transform: translate(-49.6px, 0px); }
}
@keyframes la-gallery-horizontal-photos-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.37% { opacity: 1; animation-timing-function: steps(1, end); }
  89.68%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-horizontal .la-gallery-horizontal__fx-photos-film, .la-gallery-horizontal .la-gallery-horizontal__fx-photos { animation: none !important; } }
`

export function GalleryHorizontalIcon({ size = 24, animate, className, ...props }: GalleryHorizontalIconProps) {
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
      className={`la-gallery-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-gallery-horizontal-frame-${uid}`}>
          <rect x="6.6" y="3.6" width="10.8" height="16.8" rx="1.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-gallery-horizontal-frame-${uid})`}>
        <g className="la-gallery-horizontal__fx-photos" fill="currentColor" stroke="none">
          <g className="la-gallery-horizontal__fx-photos-film">
            <g transform="translate(24.4 12)">
              <circle className="la-gallery-horizontal__fx-photos-pic" cx="1.5" cy="-3" r="1.7" />
              <path className="la-gallery-horizontal__fx-photos-pic" d="M-5.4 8.4V2.2L-1.2-.2 5.4 4V8.4z" />
            </g>
            <g transform="translate(36.8 12)">
              <path className="la-gallery-horizontal__fx-photos-pic" fillRule="evenodd" d="M-5.4 -8.4H5.4V8.4H-5.4zM0 3.5 -2.9.5A1.9 1.9 0 0 1 0-1.9 1.9 1.9 0 0 1 2.9.5z" />
            </g>
            <g transform="translate(49.2 12)">
              <path className="la-gallery-horizontal__fx-photos-pic" fill="none" stroke="currentColor" d="M-1.9-1.7v.2M1.9-1.7v.2M-2.3 1.5c1.2 1.5 3.4 1.5 4.6 0" />
            </g>
          </g>
        </g>
      </g>
      <rect width="12" height="18" x="6" y="3" rx="2" />
      <path d="M2 3v18" />
      <path d="M22 3v18" />
    </svg>
  )
}

export default GalleryHorizontalIcon
