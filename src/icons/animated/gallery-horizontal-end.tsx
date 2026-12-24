import { type SVGProps, useId } from 'react'

export interface GalleryHorizontalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dealt onto the pile: one photo after another lands on the front, the hills, a heart, a smiling face, each covering
// the last and knocking the pile behind it back a notch; the last one is still blank.
const css = `
.la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-hills { opacity: 0; }
.la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-heart { opacity: 0; }
.la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-face { opacity: 0; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-in-hills-card, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-in-hills-card { animation: la-gallery-horizontal-end-hills 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__w-hills, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__w-hills { animation: la-gallery-horizontal-end-cover-hills 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-in-hills, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-in-hills { animation: la-gallery-horizontal-end-in-hills-show 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-in-heart-card, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-in-heart-card { animation: la-gallery-horizontal-end-heart 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__w-heart, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__w-heart { animation: la-gallery-horizontal-end-cover-heart 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-in-heart, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-in-heart { animation: la-gallery-horizontal-end-in-heart-show 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-in-face-card, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-in-face-card { animation: la-gallery-horizontal-end-face 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__w-face, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__w-face { animation: la-gallery-horizontal-end-cover-face 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-in-face, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-in-face { animation: la-gallery-horizontal-end-in-face-show 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__edge-1, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__edge-1 { animation: la-gallery-horizontal-end-edge-1 1.35s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__edge-2, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__edge-2 { animation: la-gallery-horizontal-end-edge-2 1.35s both; }
@keyframes la-gallery-horizontal-end-hills {
  0% { transform: translate(12.4px, 0px); animation-timing-function: steps(1, end); }
  4.44% { transform: translate(12.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  15.56%, 100% { transform: none; }
}
@keyframes la-gallery-horizontal-end-cover-hills {
  0% { transform: none; animation-timing-function: steps(1, end); }
  27.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  38.15% { transform: translate(-12.4px, 0px); animation-timing-function: steps(1, end); }
  39.63%, 100% { transform: none; }
}
@keyframes la-gallery-horizontal-end-in-hills-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; animation-timing-function: steps(1, end); }
  38.15%, 100% { opacity: 0; }
}
@keyframes la-gallery-horizontal-end-heart {
  0% { transform: translate(12.4px, 0px); animation-timing-function: steps(1, end); }
  27.04% { transform: translate(12.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  38.15%, 100% { transform: none; }
}
@keyframes la-gallery-horizontal-end-cover-heart {
  0% { transform: none; animation-timing-function: steps(1, end); }
  49.63% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  60.74% { transform: translate(-12.4px, 0px); animation-timing-function: steps(1, end); }
  62.22%, 100% { transform: none; }
}
@keyframes la-gallery-horizontal-end-in-heart-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.04% { opacity: 1; animation-timing-function: steps(1, end); }
  60.74%, 100% { opacity: 0; }
}
@keyframes la-gallery-horizontal-end-face {
  0% { transform: translate(12.4px, 0px); animation-timing-function: steps(1, end); }
  49.63% { transform: translate(12.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  60.74%, 100% { transform: none; }
}
@keyframes la-gallery-horizontal-end-cover-face {
  0% { transform: none; animation-timing-function: steps(1, end); }
  72.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  83.33% { transform: translate(-12.4px, 0px); animation-timing-function: steps(1, end); }
  84.81%, 100% { transform: none; }
}
@keyframes la-gallery-horizontal-end-in-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49.63% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-gallery-horizontal-end-edge-1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  14.81% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.52% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; animation-timing-function: steps(1, end); }
  37.41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.11% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.26% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.7% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.85% { transform: none; animation-timing-function: steps(1, end); }
  82.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.3% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@keyframes la-gallery-horizontal-end-edge-2 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  14.81% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.52% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; animation-timing-function: steps(1, end); }
  37.41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.11% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.26% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.7% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.85% { transform: none; animation-timing-function: steps(1, end); }
  82.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.3% { transform: translate(-0.9px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-hills-card, .la-gallery-horizontal-end .la-gallery-horizontal-end__w-hills, .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-hills, .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-heart-card, .la-gallery-horizontal-end .la-gallery-horizontal-end__w-heart, .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-heart, .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-face-card, .la-gallery-horizontal-end .la-gallery-horizontal-end__w-face, .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-in-face, .la-gallery-horizontal-end .la-gallery-horizontal-end__edge-1, .la-gallery-horizontal-end .la-gallery-horizontal-end__edge-2 { animation: none !important; } }
`

export function GalleryHorizontalEndIcon({ size = 24, animate, className, ...props }: GalleryHorizontalEndIconProps) {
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
      className={`la-gallery-horizontal-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-gallery-horizontal-end-frame-${uid}`}>
          <rect x="10.6" y="3.6" width="10.8" height="16.8" rx="1.4" />
        </clipPath>
        <clipPath id={`la-gallery-horizontal-end-hills-${uid}`}>
          <path className="la-gallery-horizontal-end__w-hills" d="M10.6 3.6h10.8v16.8h-10.8z" />
        </clipPath>
        <clipPath id={`la-gallery-horizontal-end-heart-${uid}`}>
          <path className="la-gallery-horizontal-end__w-heart" d="M10.6 3.6h10.8v16.8h-10.8z" />
        </clipPath>
        <clipPath id={`la-gallery-horizontal-end-face-${uid}`}>
          <path className="la-gallery-horizontal-end__w-face" d="M10.6 3.6h10.8v16.8h-10.8z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-gallery-horizontal-end-frame-${uid})`} fill="currentColor" stroke="none">
        <g clipPath={`url(#la-gallery-horizontal-end-hills-${uid})`}>
          <g className="la-gallery-horizontal-end__fx-in-hills">
            <g className="la-gallery-horizontal-end__fx-in-hills-card">
              <g transform="translate(16 12)">
                <circle className="la-gallery-horizontal-end__fx-in-hills-pic" cx="1.5" cy="-3" r="1.7" />
                <path className="la-gallery-horizontal-end__fx-in-hills-pic" d="M-5.4 8.4V2.2L-1.2-.2 5.4 4V8.4z" />
              </g>
            </g>
          </g>
        </g>
        <g clipPath={`url(#la-gallery-horizontal-end-heart-${uid})`}>
          <g className="la-gallery-horizontal-end__fx-in-heart">
            <g className="la-gallery-horizontal-end__fx-in-heart-card">
              <g transform="translate(16 12)">
                <path className="la-gallery-horizontal-end__fx-in-heart-pic" fillRule="evenodd" d="M-5.4 -8.4H5.4V8.4H-5.4zM0 3.5 -2.9.5A1.9 1.9 0 0 1 0-1.9 1.9 1.9 0 0 1 2.9.5z" />
              </g>
            </g>
          </g>
        </g>
        <g clipPath={`url(#la-gallery-horizontal-end-face-${uid})`}>
          <g className="la-gallery-horizontal-end__fx-in-face">
            <g className="la-gallery-horizontal-end__fx-in-face-card">
              <g transform="translate(16 12)">
                <path className="la-gallery-horizontal-end__fx-in-face-pic" fill="none" stroke="currentColor" d="M-1.9-1.7v.2M1.9-1.7v.2M-2.3 1.5c1.2 1.5 3.4 1.5 4.6 0" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <rect width="12" height="18" x="10" y="3" rx="2" />
      <path className="la-gallery-horizontal-end__edge-1" d="M2 7v10" />
      <path className="la-gallery-horizontal-end__edge-2" d="M6 5v14" />
    </svg>
  )
}

export default GalleryHorizontalEndIcon
