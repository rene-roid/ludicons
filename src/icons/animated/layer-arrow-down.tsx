import type { SVGProps } from 'react'

export interface LayerArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent down a layer: the arrow is drawn back up into the sheet, then shoots down out of it and drags the sheet
// along, which lets go and rises back.
const css = `
.la-layer-arrow-down:hover .la-layer-arrow-down__head, .la-layer-arrow-down.la-on .la-layer-arrow-down__head { animation: la-layer-arrow-down-head 1.05s both; }
.la-layer-arrow-down:hover .la-layer-arrow-down__shaft, .la-layer-arrow-down.la-on .la-layer-arrow-down__shaft { animation: la-layer-arrow-down-shaft 1.05s both; }
.la-layer-arrow-down:hover .la-layer-arrow-down__sheet, .la-layer-arrow-down.la-on .la-layer-arrow-down__sheet { animation: la-layer-arrow-down-sheet 1.05s both; }
@keyframes la-layer-arrow-down-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 55% { transform: translate(0, 2px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-layer-arrow-down-shaft {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  .1% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: ease-in-out; }
  27%, 33% { transform: translate(0, -2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .45; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: translate(0, 2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .05; animation-timing-function: steps(1, end); }
  45.1%, 55% { transform: translate(0, 2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-layer-arrow-down-sheet {
  0% { transform: none; animation-timing-function: ease-in-out; }
  27%, 36% { transform: translate(0, -2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 55% { transform: translate(0, 3.5px); animation-timing-function: cubic-bezier(.35, .1, .35, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layer-arrow-down .la-layer-arrow-down__head, .la-layer-arrow-down .la-layer-arrow-down__shaft, .la-layer-arrow-down .la-layer-arrow-down__sheet { animation: none !important; } }
`

export function LayerArrowDownIcon({ size = 24, animate, className, ...props }: LayerArrowDownIconProps) {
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
      className={`la-layer-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-layer-arrow-down__sheet">
        <path d="M22 10a1 1 0 0 1-.59.92l-5.077 2.308" />
        <path d="M22.017 10.005a1 1 0 0 0-.597-.916l-8.59-3.91a2 2 0 0 0-1.66.001L2.6 9.08a1 1 0 0 0-.02 1.831l5.093 2.316" />
      </g>
      <path className="la-layer-arrow-down__shaft" pathLength={1} d="M12 10v10" />
      <path className="la-layer-arrow-down__head" d="m9 17 3 3 3-3" />
    </svg>
  )
}

export default LayerArrowDownIcon
