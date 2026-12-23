import type { SVGProps } from 'react'

export interface GalleryVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carousel: swiped on by one picture. The middle picture glides up and folds up into the thin edge at the top, while
// the edge waiting at the bottom unfolds into the next picture right behind it, and a new edge grows in. It ends on
// the same layout, so the next play is the next swipe.
const css = `
.la-gallery-vertical .la-gallery-vertical__fx-next { opacity: 0; }
.la-gallery-vertical:hover .la-gallery-vertical__card, .la-gallery-vertical.la-on .la-gallery-vertical__card { animation: la-gallery-vertical-fold .95s both; }
.la-gallery-vertical:hover .la-gallery-vertical__fx-next, .la-gallery-vertical.la-on .la-gallery-vertical__fx-next { animation: la-gallery-vertical-unfold .95s both; }
.la-gallery-vertical:hover .la-gallery-vertical__first, .la-gallery-vertical.la-on .la-gallery-vertical__first { animation: la-gallery-vertical-leave .95s both; }
.la-gallery-vertical:hover .la-gallery-vertical__last, .la-gallery-vertical.la-on .la-gallery-vertical__last { animation: la-gallery-vertical-enter .95s both; }
@keyframes la-gallery-vertical-fold {
  0% { x: 3px; y: 6px; width: 18px; height: 12px; animation-timing-function: cubic-bezier(.5, 0, .5, .8); }
  50% { x: 3px; y: 2px; width: 18px; height: 2.6px; animation-timing-function: steps(1, end); }
  50.1%, 99.9% { x: 3px; y: 2px; width: 18px; height: 0.01px; animation-timing-function: steps(1, end); }
  100% { x: 3px; y: 6px; width: 18px; height: 12px; }
}
@keyframes la-gallery-vertical-unfold {
  0% { opacity: 0; x: 3px; y: 22px; width: 18px; height: 0.01px; animation-timing-function: steps(1, end); }
  21% { opacity: 1; x: 3px; y: 19.4px; width: 18px; height: 2.6px; animation-timing-function: cubic-bezier(.5, .1, .25, 1); }
  80%, 99.9% { opacity: 1; x: 3px; y: 6px; width: 18px; height: 12px; animation-timing-function: steps(1, end); }
  100% { opacity: 0; x: 3px; y: 6px; width: 18px; height: 12px; }
}
@keyframes la-gallery-vertical-leave {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  26% { opacity: 1; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  26.1%, 99.9% { opacity: 0; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-gallery-vertical-enter {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 0; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  84%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-vertical .la-gallery-vertical__card, .la-gallery-vertical .la-gallery-vertical__fx-next, .la-gallery-vertical .la-gallery-vertical__first, .la-gallery-vertical .la-gallery-vertical__last { animation: none !important; } }
`

export function GalleryVerticalIcon({ size = 24, animate, className, ...props }: GalleryVerticalIconProps) {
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
      <path className="la-gallery-vertical__first" pathLength={1} d="M3 2h18" />
      <rect className="la-gallery-vertical__card" width="18" height="12" x="3" y="6" rx="2" />
      {/* the next picture, folded onto the far edge until the swipe */}
      <rect className="la-gallery-vertical__fx-next" width="18" height="0.01" x="3" y="22" rx="2" />
      <path className="la-gallery-vertical__last" pathLength={1} d="M3 22h18" />
    </svg>
  )
}

export default GalleryVerticalIcon
