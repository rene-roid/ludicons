import { type SVGProps, useId } from 'react'

export interface GalleryThumbnailsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slideshow: the four thumbnails are picked one after another, each stretching out while it is on, and its picture
// comes up large in the frame: the hills, a heart, a smiling face, the moon.
const css = `
.la-gallery-thumbnails .la-gallery-thumbnails__fx-hills { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-1 { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-1 { transform-box: fill-box; transform-origin: center; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-heart { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-2 { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-2 { transform-box: fill-box; transform-origin: center; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-face { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-3 { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-3 { transform-box: fill-box; transform-origin: center; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-moon { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-4 { opacity: 0; }
.la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-4 { transform-box: fill-box; transform-origin: center; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-hills, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-hills { animation: la-gallery-thumbnails-hills-show 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-pick-1, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-pick-1 { animation: la-gallery-thumbnails-pick-1 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-heart, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-heart { animation: la-gallery-thumbnails-heart-show 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-pick-2, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-pick-2 { animation: la-gallery-thumbnails-pick-2 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-face, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-face { animation: la-gallery-thumbnails-face-show 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-pick-3, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-pick-3 { animation: la-gallery-thumbnails-pick-3 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-moon, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-moon { animation: la-gallery-thumbnails-moon-show 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__fx-pick-4, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__fx-pick-4 { animation: la-gallery-thumbnails-pick-4 1.35s both; }
.la-gallery-thumbnails:hover .la-gallery-thumbnails__dots, .la-gallery-thumbnails.la-on .la-gallery-thumbnails__dots { animation: la-gallery-thumbnails-dots 1.35s both; }
@keyframes la-gallery-thumbnails-hills-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.67% { opacity: 1; animation-timing-function: steps(1, end); }
  27.41%, 100% { opacity: 0; }
}
@keyframes la-gallery-thumbnails-pick-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; stroke-width: 2px; transform: scaleX(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.11% { opacity: 1; stroke-width: 2.6px; transform: none; animation-timing-function: steps(1, end); }
  25.19%, 100% { opacity: 0; stroke-width: 2px; transform: none; }
}
@keyframes la-gallery-thumbnails-heart-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.41% { opacity: 1; animation-timing-function: steps(1, end); }
  48.15%, 100% { opacity: 0; }
}
@keyframes la-gallery-thumbnails-pick-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.19% { opacity: 1; stroke-width: 2px; transform: scaleX(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.85% { opacity: 1; stroke-width: 2.6px; transform: none; animation-timing-function: steps(1, end); }
  45.93%, 100% { opacity: 0; stroke-width: 2px; transform: none; }
}
@keyframes la-gallery-thumbnails-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.15% { opacity: 1; animation-timing-function: steps(1, end); }
  68.89%, 100% { opacity: 0; }
}
@keyframes la-gallery-thumbnails-pick-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  45.93% { opacity: 1; stroke-width: 2px; transform: scaleX(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.59% { opacity: 1; stroke-width: 2.6px; transform: none; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; stroke-width: 2px; transform: none; }
}
@keyframes la-gallery-thumbnails-moon-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  68.89% { opacity: 1; animation-timing-function: steps(1, end); }
  87.41%, 100% { opacity: 0; }
}
@keyframes la-gallery-thumbnails-pick-4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; stroke-width: 2px; transform: scaleX(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.33% { opacity: 1; stroke-width: 2.6px; transform: none; animation-timing-function: steps(1, end); }
  87.41%, 100% { opacity: 0; stroke-width: 2px; transform: none; }
}
@keyframes la-gallery-thumbnails-dots {
  0% { stroke-dasharray: 1.05 3; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.44% { stroke-dasharray: .05 3; transform: translateX(.5px); animation-timing-function: linear; }
  87.41% { stroke-dasharray: .05 3; transform: translateX(.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.81%, 100% { stroke-dasharray: 1.05 3; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-thumbnails .la-gallery-thumbnails__fx-hills, .la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-1, .la-gallery-thumbnails .la-gallery-thumbnails__fx-heart, .la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-2, .la-gallery-thumbnails .la-gallery-thumbnails__fx-face, .la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-3, .la-gallery-thumbnails .la-gallery-thumbnails__fx-moon, .la-gallery-thumbnails .la-gallery-thumbnails__fx-pick-4, .la-gallery-thumbnails .la-gallery-thumbnails__dots { animation: none !important; } }
`

export function GalleryThumbnailsIcon({ size = 24, animate, className, ...props }: GalleryThumbnailsIconProps) {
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
      className={`la-gallery-thumbnails${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-gallery-thumbnails-frame-${uid}`}>
          <rect x="3.6" y="3.6" width="16.8" height="12.8" rx="1.4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-gallery-thumbnails-frame-${uid})`} fill="currentColor" stroke="none">
        <g className="la-gallery-thumbnails__fx-hills">
          <g transform="translate(12 10)">
            <circle className="la-gallery-thumbnails__fx-hills-pic" cx="3.4" cy="-1.5" r="1.7" />
            <path className="la-gallery-thumbnails__fx-hills-pic" d="M-8.4 6.4V.4L-3.4-2.2 1.2 2.4 3.2 .9 8.4 3.6V6.4z" />
          </g>
        </g>
        <g className="la-gallery-thumbnails__fx-heart">
          <g transform="translate(12 10)">
            <path className="la-gallery-thumbnails__fx-heart-pic" fillRule="evenodd" d="M-8.4 -6.4H8.4V6.4H-8.4zM0 3.5 -2.9.5A1.9 1.9 0 0 1 0-1.9 1.9 1.9 0 0 1 2.9.5z" />
          </g>
        </g>
        <g className="la-gallery-thumbnails__fx-face">
          <g transform="translate(12 10)">
            <path className="la-gallery-thumbnails__fx-face-pic" fill="none" stroke="currentColor" d="M-1.9-1.7v.2M1.9-1.7v.2M-2.3 1.5c1.2 1.5 3.4 1.5 4.6 0" />
          </g>
        </g>
        <g className="la-gallery-thumbnails__fx-moon">
          <g transform="translate(12 10)">
            <path className="la-gallery-thumbnails__fx-moon-pic" fillRule="evenodd" d="M-8.4 -6.4H8.4V6.4H-8.4zM.6-3.2A3.2 3.2 0 1 0 3.2.6 2.5 2.5 0 0 1 .6-3.2z" />
          </g>
        </g>
      </g>
      <rect width="18" height="14" x="3" y="3" rx="2" />
      <path className="la-gallery-thumbnails__dots" d="M4 21h1" />
      <path className="la-gallery-thumbnails__dots" d="M9 21h1" />
      <path className="la-gallery-thumbnails__dots" d="M14 21h1" />
      <path className="la-gallery-thumbnails__dots" d="M19 21h1" />
      <path className="la-gallery-thumbnails__fx-pick-1" d="M3.4 21h2.2" />
      <path className="la-gallery-thumbnails__fx-pick-2" d="M8.4 21h2.2" />
      <path className="la-gallery-thumbnails__fx-pick-3" d="M13.4 21h2.2" />
      <path className="la-gallery-thumbnails__fx-pick-4" d="M18.4 21h2.2" />
    </svg>
  )
}

export default GalleryThumbnailsIcon
