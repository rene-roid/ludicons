import { type SVGProps, useId } from 'react'

export interface GalleryVerticalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dealt onto the pile: one photo after another lands on the front, the hills, a heart, a smiling face, each covering
// the last and knocking the pile behind it back a notch; the last one is still blank.
const css = `
.la-gallery-vertical-end .la-gallery-vertical-end__fx-in-hills { opacity: 0; }
.la-gallery-vertical-end .la-gallery-vertical-end__fx-in-heart { opacity: 0; }
.la-gallery-vertical-end .la-gallery-vertical-end__fx-in-face { opacity: 0; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-in-hills-card, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-in-hills-card { animation: la-gallery-vertical-end-hills 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__w-hills, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__w-hills { animation: la-gallery-vertical-end-cover-hills 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-in-hills, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-in-hills { animation: la-gallery-vertical-end-in-hills-show 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-in-heart-card, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-in-heart-card { animation: la-gallery-vertical-end-heart 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__w-heart, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__w-heart { animation: la-gallery-vertical-end-cover-heart 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-in-heart, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-in-heart { animation: la-gallery-vertical-end-in-heart-show 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-in-face-card, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-in-face-card { animation: la-gallery-vertical-end-face 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__w-face, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__w-face { animation: la-gallery-vertical-end-cover-face 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-in-face, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-in-face { animation: la-gallery-vertical-end-in-face-show 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__edge-1, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__edge-1 { animation: la-gallery-vertical-end-edge-1 1.35s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__edge-2, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__edge-2 { animation: la-gallery-vertical-end-edge-2 1.35s both; }
@keyframes la-gallery-vertical-end-hills {
  0% { transform: translate(0px, 12.4px); animation-timing-function: steps(1, end); }
  4.44% { transform: translate(0px, 12.4px); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  15.56%, 100% { transform: none; }
}
@keyframes la-gallery-vertical-end-cover-hills {
  0% { transform: none; animation-timing-function: steps(1, end); }
  27.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  38.15% { transform: translate(0px, -12.4px); animation-timing-function: steps(1, end); }
  39.63%, 100% { transform: none; }
}
@keyframes la-gallery-vertical-end-in-hills-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; animation-timing-function: steps(1, end); }
  38.15%, 100% { opacity: 0; }
}
@keyframes la-gallery-vertical-end-heart {
  0% { transform: translate(0px, 12.4px); animation-timing-function: steps(1, end); }
  27.04% { transform: translate(0px, 12.4px); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  38.15%, 100% { transform: none; }
}
@keyframes la-gallery-vertical-end-cover-heart {
  0% { transform: none; animation-timing-function: steps(1, end); }
  49.63% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  60.74% { transform: translate(0px, -12.4px); animation-timing-function: steps(1, end); }
  62.22%, 100% { transform: none; }
}
@keyframes la-gallery-vertical-end-in-heart-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.04% { opacity: 1; animation-timing-function: steps(1, end); }
  60.74%, 100% { opacity: 0; }
}
@keyframes la-gallery-vertical-end-face {
  0% { transform: translate(0px, 12.4px); animation-timing-function: steps(1, end); }
  49.63% { transform: translate(0px, 12.4px); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  60.74%, 100% { transform: none; }
}
@keyframes la-gallery-vertical-end-cover-face {
  0% { transform: none; animation-timing-function: steps(1, end); }
  72.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  83.33% { transform: translate(0px, -12.4px); animation-timing-function: steps(1, end); }
  84.81%, 100% { transform: none; }
}
@keyframes la-gallery-vertical-end-in-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49.63% { opacity: 1; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-gallery-vertical-end-edge-1 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  14.81% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.52% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; animation-timing-function: steps(1, end); }
  37.41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.11% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.26% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.7% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.85% { transform: none; animation-timing-function: steps(1, end); }
  82.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.3% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@keyframes la-gallery-vertical-end-edge-2 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  14.81% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.52% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: none; animation-timing-function: steps(1, end); }
  37.41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.11% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.26% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.7% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.85% { transform: none; animation-timing-function: steps(1, end); }
  82.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.3% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-vertical-end .la-gallery-vertical-end__fx-in-hills-card, .la-gallery-vertical-end .la-gallery-vertical-end__w-hills, .la-gallery-vertical-end .la-gallery-vertical-end__fx-in-hills, .la-gallery-vertical-end .la-gallery-vertical-end__fx-in-heart-card, .la-gallery-vertical-end .la-gallery-vertical-end__w-heart, .la-gallery-vertical-end .la-gallery-vertical-end__fx-in-heart, .la-gallery-vertical-end .la-gallery-vertical-end__fx-in-face-card, .la-gallery-vertical-end .la-gallery-vertical-end__w-face, .la-gallery-vertical-end .la-gallery-vertical-end__fx-in-face, .la-gallery-vertical-end .la-gallery-vertical-end__edge-1, .la-gallery-vertical-end .la-gallery-vertical-end__edge-2 { animation: none !important; } }
`

export function GalleryVerticalEndIcon({ size = 24, animate, className, ...props }: GalleryVerticalEndIconProps) {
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
      className={`la-gallery-vertical-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-gallery-vertical-end-frame-${uid}`}>
          <rect x="3.6" y="10.6" width="16.8" height="10.8" rx="1.4" />
        </clipPath>
        <clipPath id={`la-gallery-vertical-end-hills-${uid}`}>
          <path className="la-gallery-vertical-end__w-hills" d="M3.6 10.6h16.8v10.8h-16.8z" />
        </clipPath>
        <clipPath id={`la-gallery-vertical-end-heart-${uid}`}>
          <path className="la-gallery-vertical-end__w-heart" d="M3.6 10.6h16.8v10.8h-16.8z" />
        </clipPath>
        <clipPath id={`la-gallery-vertical-end-face-${uid}`}>
          <path className="la-gallery-vertical-end__w-face" d="M3.6 10.6h16.8v10.8h-16.8z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-gallery-vertical-end-frame-${uid})`} fill="currentColor" stroke="none">
        <g clipPath={`url(#la-gallery-vertical-end-hills-${uid})`}>
          <g className="la-gallery-vertical-end__fx-in-hills">
            <g className="la-gallery-vertical-end__fx-in-hills-card">
              <g transform="translate(12 16)">
                <circle className="la-gallery-vertical-end__fx-in-hills-pic" cx="3.4" cy="-1.5" r="1.7" />
                <path className="la-gallery-vertical-end__fx-in-hills-pic" d="M-8.4 5.4V.4L-3.4-2.2 1.2 2.4 3.2 .9 8.4 3.6V5.4z" />
              </g>
            </g>
          </g>
        </g>
        <g clipPath={`url(#la-gallery-vertical-end-heart-${uid})`}>
          <g className="la-gallery-vertical-end__fx-in-heart">
            <g className="la-gallery-vertical-end__fx-in-heart-card">
              <g transform="translate(12 16)">
                <path className="la-gallery-vertical-end__fx-in-heart-pic" fillRule="evenodd" d="M-8.4 -5.4H8.4V5.4H-8.4zM0 3.5 -2.9.5A1.9 1.9 0 0 1 0-1.9 1.9 1.9 0 0 1 2.9.5z" />
              </g>
            </g>
          </g>
        </g>
        <g clipPath={`url(#la-gallery-vertical-end-face-${uid})`}>
          <g className="la-gallery-vertical-end__fx-in-face">
            <g className="la-gallery-vertical-end__fx-in-face-card">
              <g transform="translate(12 16)">
                <path className="la-gallery-vertical-end__fx-in-face-pic" fill="none" stroke="currentColor" d="M-1.9-1.7v.2M1.9-1.7v.2M-2.3 1.5c1.2 1.5 3.4 1.5 4.6 0" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <rect width="18" height="12" x="3" y="10" rx="2" />
      <path className="la-gallery-vertical-end__edge-1" d="M7 2h10" />
      <path className="la-gallery-vertical-end__edge-2" d="M5 6h14" />
    </svg>
  )
}

export default GalleryVerticalEndIcon
