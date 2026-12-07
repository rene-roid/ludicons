import type { SVGProps } from 'react'

export interface BrainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A thought fires: the brain's insides go blank (the fold folds back into its tip on the stem, and the stem drains
// down into the brain stem at the bottom), then the thought shoots up the stem, faster and faster, and as it passes
// the fold's tip the fold flicks open to both sides (__fx halves stand in for the one-path fold); the outline stays
// still throughout.
const css = `
.la-brain__fx-fold { opacity: 0; }
.la-brain:hover .la-brain__stem, .la-brain.la-on .la-brain__stem { animation: la-brain-rise .8s both; }
.la-brain:hover .la-brain__fold, .la-brain.la-on .la-brain__fold { animation: la-brain-hide .8s steps(1, end) both; }
.la-brain:hover .la-brain__fx-fold, .la-brain.la-on .la-brain__fx-fold { animation: la-brain-show .8s steps(1, end) both, la-brain-flick .8s both; }
@keyframes la-brain-rise {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  16%, 21% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .8); }
  44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 41% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  60%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-brain-hide {
  0% { opacity: 1; }
  1%, 60% { opacity: 0; }
  60.5%, 100% { opacity: 1; }
}
@keyframes la-brain-show {
  0% { opacity: 0; }
  1%, 60% { opacity: 1; }
  60.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-brain .la-brain__stem, .la-brain .la-brain__fold, .la-brain .la-brain__fx-fold { animation: none !important; } }
`

export function BrainIcon({ size = 24, animate, className, ...props }: BrainIconProps) {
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
      className={`la-brain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-brain__stem" pathLength={1} d="M12 18V5" />
      <path className="la-brain__fold" d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
      <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
      <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
      <path d="M18 18a4 4 0 0 0 2-7.465" />
      <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
      <path d="M6 18a4 4 0 0 1-2-7.465" />
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
      {/* the fold in two halves, each drawn out from its tip on the stem */}
      <path className="la-brain__fx-fold" pathLength={1} d="M12 9a4.17 4.17 0 0 0 3 4" />
      <path className="la-brain__fx-fold" pathLength={1} d="M12 9a4.17 4.17 0 0 1-3 4" />
    </svg>
  )
}

export default BrainIcon
