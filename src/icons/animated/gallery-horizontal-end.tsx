import type { SVGProps } from 'react'

export interface GalleryHorizontalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicked through to the end: the front picture glides left and folds up into the edge behind it, that edge moves one
// place further back and the furthest one drops out of the stack, then a fresh picture unfolds at the right into the
// front place. The stack looks the same again, so each play is one more picture.
const css = `
.la-gallery-horizontal-end .la-gallery-horizontal-end__fx-next { opacity: 0; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__card, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__card { animation: la-gallery-horizontal-end-fold .95s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__near, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__near { animation: la-gallery-horizontal-end-recede .95s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__far, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__far { animation: la-gallery-horizontal-end-leave .95s both; }
.la-gallery-horizontal-end:hover .la-gallery-horizontal-end__fx-next, .la-gallery-horizontal-end.la-on .la-gallery-horizontal-end__fx-next { animation: la-gallery-horizontal-end-unfold .95s both; }
@keyframes la-gallery-horizontal-end-fold {
  0% { x: 10px; y: 3px; width: 12px; height: 18px; animation-timing-function: cubic-bezier(.5, 0, .5, .8); }
  48% { x: 6px; y: 5px; width: 2.6px; height: 14px; animation-timing-function: steps(1, end); }
  48.1%, 99.9% { x: 6px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: steps(1, end); }
  100% { x: 10px; y: 3px; width: 12px; height: 18px; }
}
@keyframes la-gallery-horizontal-end-recede {
  0% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  48%, 99.9% { transform: translateX(-4px); stroke-dasharray: 0.714 2; stroke-dashoffset: -0.143; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-gallery-horizontal-end-leave {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20% { opacity: 1; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  20.1%, 99.9% { opacity: 0; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-gallery-horizontal-end-unfold {
  0% { opacity: 0; x: 22px; y: 8px; width: 0.01px; height: 8px; animation-timing-function: steps(1, end); }
  22% { opacity: 1; x: 19.4px; y: 8px; width: 2.6px; height: 8px; animation-timing-function: cubic-bezier(.4, .3, .3, 1); }
  82%, 99.9% { opacity: 1; x: 10px; y: 3px; width: 12px; height: 18px; animation-timing-function: steps(1, end); }
  100% { opacity: 0; x: 10px; y: 3px; width: 12px; height: 18px; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-horizontal-end .la-gallery-horizontal-end__card, .la-gallery-horizontal-end .la-gallery-horizontal-end__near, .la-gallery-horizontal-end .la-gallery-horizontal-end__far, .la-gallery-horizontal-end .la-gallery-horizontal-end__fx-next { animation: none !important; } }
`

export function GalleryHorizontalEndIcon({ size = 24, animate, className, ...props }: GalleryHorizontalEndIconProps) {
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
      <path className="la-gallery-horizontal-end__far" pathLength={1} d="M2 7v10" />
      <path className="la-gallery-horizontal-end__near" pathLength={1} d="M6 5v14" />
      <rect className="la-gallery-horizontal-end__card" width="12" height="18" x="10" y="3" rx="2" />
      {/* the fresh picture that unfolds into the front place */}
      <rect className="la-gallery-horizontal-end__fx-next" width="0.01" height="8" x="22" y="8" rx="2" />
    </svg>
  )
}

export default GalleryHorizontalEndIcon
