import type { SVGProps } from 'react'

export interface GalleryVerticalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Flicked through to the end: the front picture glides up and folds up into the edge behind it, that edge moves one
// place further back and the furthest one drops out of the stack, then a fresh picture unfolds at the bottom into the
// front place. The stack looks the same again, so each play is one more picture.
const css = `
.la-gallery-vertical-end .la-gallery-vertical-end__fx-next { opacity: 0; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__card, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__card { animation: la-gallery-vertical-end-fold .95s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__near, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__near { animation: la-gallery-vertical-end-recede .95s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__far, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__far { animation: la-gallery-vertical-end-leave .95s both; }
.la-gallery-vertical-end:hover .la-gallery-vertical-end__fx-next, .la-gallery-vertical-end.la-on .la-gallery-vertical-end__fx-next { animation: la-gallery-vertical-end-unfold .95s both; }
@keyframes la-gallery-vertical-end-fold {
  0% { x: 3px; y: 10px; width: 18px; height: 12px; animation-timing-function: cubic-bezier(.5, 0, .5, .8); }
  48% { x: 5px; y: 6px; width: 14px; height: 2.6px; animation-timing-function: steps(1, end); }
  48.1%, 99.9% { x: 5px; y: 6px; width: 14px; height: 0.01px; animation-timing-function: steps(1, end); }
  100% { x: 3px; y: 10px; width: 18px; height: 12px; }
}
@keyframes la-gallery-vertical-end-recede {
  0% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .2, 1); }
  48%, 99.9% { transform: translateY(-4px); stroke-dasharray: 0.714 2; stroke-dashoffset: -0.143; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-gallery-vertical-end-leave {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20% { opacity: 1; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  20.1%, 99.9% { opacity: 0; stroke-dasharray: 0.05 2; stroke-dashoffset: -0.475; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-gallery-vertical-end-unfold {
  0% { opacity: 0; x: 8px; y: 22px; width: 8px; height: 0.01px; animation-timing-function: steps(1, end); }
  22% { opacity: 1; x: 8px; y: 19.4px; width: 8px; height: 2.6px; animation-timing-function: cubic-bezier(.4, .3, .3, 1); }
  82%, 99.9% { opacity: 1; x: 3px; y: 10px; width: 18px; height: 12px; animation-timing-function: steps(1, end); }
  100% { opacity: 0; x: 3px; y: 10px; width: 18px; height: 12px; }
}
@media (prefers-reduced-motion: reduce) { .la-gallery-vertical-end .la-gallery-vertical-end__card, .la-gallery-vertical-end .la-gallery-vertical-end__near, .la-gallery-vertical-end .la-gallery-vertical-end__far, .la-gallery-vertical-end .la-gallery-vertical-end__fx-next { animation: none !important; } }
`

export function GalleryVerticalEndIcon({ size = 24, animate, className, ...props }: GalleryVerticalEndIconProps) {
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
      <path className="la-gallery-vertical-end__far" pathLength={1} d="M7 2h10" />
      <path className="la-gallery-vertical-end__near" pathLength={1} d="M5 6h14" />
      <rect className="la-gallery-vertical-end__card" width="18" height="12" x="3" y="10" rx="2" />
      {/* the fresh picture that unfolds into the front place */}
      <rect className="la-gallery-vertical-end__fx-next" width="8" height="0.01" x="8" y="22" rx="2" />
    </svg>
  )
}

export default GalleryVerticalEndIcon
