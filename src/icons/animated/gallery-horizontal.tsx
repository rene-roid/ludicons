import type { SVGProps } from 'react'

export interface GalleryHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carousel: swiped on by one picture. The middle picture glides left and folds up into the thin edge at the left,
// while the edge waiting at the right unfolds into the next picture right behind it, and a new edge grows in. It ends
// on the same layout, so the next play is the next swipe.
const css = `
.la-gallery-horizontal .la-gallery-horizontal__fx-next { opacity: 0; }
.la-gallery-horizontal:hover .la-gallery-horizontal__card, .la-gallery-horizontal.la-on .la-gallery-horizontal__card { animation: la-gallery-horizontal-fold .95s both; }
.la-gallery-horizontal:hover .la-gallery-horizontal__fx-next, .la-gallery-horizontal.la-on .la-gallery-horizontal__fx-next { animation: la-gallery-horizontal-unfold .95s both; }
.la-gallery-horizontal:hover .la-gallery-horizontal__first, .la-gallery-horizontal.la-on .la-gallery-horizontal__first { animation: la-gallery-horizontal-leave .95s both; }
.la-gallery-horizontal:hover .la-gallery-horizontal__last, .la-gallery-horizontal.la-on .la-gallery-horizontal__last { animation: la-gallery-horizontal-enter .95s both; }
@keyframes la-gallery-horizontal-fold {
  0% { x: 6px; y: 3px; width: 12px; height: 18px; animation-timing-function: cubic-bezier(.5, 0, .5, .8); }
  50% { x: 2px; y: 3px; width: 2.6px; height: 18px; animation-timing-function: steps(1, end); }
  50.1%, 99.9% { x: 2px; y: 3px; width: 0.01px; height: 18px; animation-timing-function: steps(1, end); }
  100% { x: 6px; y: 3px; width: 12px; height: 18px; }
}
@keyframes la-gallery-horizontal-unfold {
  0% { opacity: 0; x: 22px; y: 3px; width: 0.01px; height: 18px; animation-timing-function: steps(1, end); }
  21% { opacity: 1; x: 19.4px; y: 3px; width: 2.6px; height: 18px; animation-timing-function: cubic-bezier(.5, .1, .25, 1); }
  80%, 99.9% { opacity: 1; x: 6px; y: 3px; width: 12px; height: 18px; animation-timing-function: steps(1, end); }
  100% { opacity: 0; x: 6px; y: 3px; width: 12px; height: 18px; }
}
@keyframes la-gallery-horizontal-leave {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26% { opacity: 1; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  26.1%, 99.9% { opacity: 0; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-gallery-horizontal-enter {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 0; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  84%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-horizontal .la-gallery-horizontal__card, .la-gallery-horizontal .la-gallery-horizontal__fx-next, .la-gallery-horizontal .la-gallery-horizontal__first, .la-gallery-horizontal .la-gallery-horizontal__last { animation: none !important; } }
`

export function GalleryHorizontalIcon({ size = 24, animate, className, ...props }: GalleryHorizontalIconProps) {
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
      <path className="la-gallery-horizontal__first" pathLength={1} d="M2 3v18" />
      <rect className="la-gallery-horizontal__card" width="12" height="18" x="6" y="3" rx="2" />
      {/* the next picture, folded onto the far edge until the swipe */}
      <rect className="la-gallery-horizontal__fx-next" width="0.01" height="18" x="22" y="3" rx="2" />
      <path className="la-gallery-horizontal__last" pathLength={1} d="M22 3v18" />
    </svg>
  )
}

export default GalleryHorizontalIcon
