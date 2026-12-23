import type { SVGProps } from 'react'

export interface LayerArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brought up a layer: the arrow is drawn back down into the sheet, then shoots up out of it and lifts the sheet
// along, which lets go and sinks back.
const css = `
.la-layer-arrow-up:hover .la-layer-arrow-up__head, .la-layer-arrow-up.la-on .la-layer-arrow-up__head { animation: la-layer-arrow-up-head 1.05s both; }
.la-layer-arrow-up:hover .la-layer-arrow-up__shaft, .la-layer-arrow-up.la-on .la-layer-arrow-up__shaft { animation: la-layer-arrow-up-shaft 1.05s both; }
.la-layer-arrow-up:hover .la-layer-arrow-up__sheet, .la-layer-arrow-up.la-on .la-layer-arrow-up__sheet { animation: la-layer-arrow-up-sheet 1.05s both; }
@keyframes la-layer-arrow-up-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 55% { transform: translate(0, -2px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-layer-arrow-up-shaft {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, 2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: translate(0, -2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: steps(1, end); }
  45.1%, 55% { transform: translate(0, -2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-layer-arrow-up-sheet {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 36% { transform: translate(0, 2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 55% { transform: translate(0, -3.5px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layer-arrow-up .la-layer-arrow-up__head, .la-layer-arrow-up .la-layer-arrow-up__shaft, .la-layer-arrow-up .la-layer-arrow-up__sheet { animation: none !important; } }
`

export function LayerArrowUpIcon({ size = 24, animate, className, ...props }: LayerArrowUpIconProps) {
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
      className={`la-layer-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-layer-arrow-up__sheet" d="M7.674 10.774 2.58 13.09a1 1 0 0 0 0 1.822l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92 1 1 0 0 0-.59-.922l-5.078-2.308" />
      <path className="la-layer-arrow-up__shaft" pathLength={1} d="M12 14V4" />
      <path className="la-layer-arrow-up__head" d="m9 7 3-3 3 3" />
    </svg>
  )
}

export default LayerArrowUpIcon
