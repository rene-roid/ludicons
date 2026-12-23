import type { SVGProps } from 'react'

export interface Columns2PlusRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Insert a column on the right: the plus is the button. It is tapped, pushed 1u into the frame with both bars drawn in
// to two thirds of their length and held a beat, and as it snaps back out the divider is shoved 4u away from it,
// widening the pane on its side to make room for the new column, held there, and eased back to the middle
// (columns-2's drag).
const css = `
.la-columns-2-plus-right:hover .la-columns-2-plus-right__plus, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__plus { animation: la-columns-2-plus-right-push 1.15s both; }
.la-columns-2-plus-right:hover .la-columns-2-plus-right__across, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__across, .la-columns-2-plus-right:hover .la-columns-2-plus-right__upright, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__upright { animation: la-columns-2-plus-right-tap 1.15s both; }
.la-columns-2-plus-right:hover .la-columns-2-plus-right__divider, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__divider { animation: la-columns-2-plus-right-shove 1.15s both; }
@keyframes la-columns-2-plus-right-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, .5); }
  12%, 22% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 100% { transform: none; }
}
@keyframes la-columns-2-plus-right-tap {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .5); }
  12%, 22% { stroke-dasharray: .65 2; stroke-dashoffset: -.175; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-columns-2-plus-right-shove {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.15, .8, .3, 1); }
  40%, 60% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-2-plus-right .la-columns-2-plus-right__plus, .la-columns-2-plus-right .la-columns-2-plus-right__across, .la-columns-2-plus-right .la-columns-2-plus-right__upright, .la-columns-2-plus-right .la-columns-2-plus-right__divider { animation: none !important; } }
`

export function Columns2PlusRightIcon({ size = 24, animate, className, ...props }: Columns2PlusRightIconProps) {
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
      className={`la-columns-2-plus-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-columns-2-plus-right__divider" d="M12 3v18" />
      <g className="la-columns-2-plus-right__plus">
        <path className="la-columns-2-plus-right__across" pathLength={1} d="M16 12h6" />
        <path className="la-columns-2-plus-right__upright" pathLength={1} d="M19 15V9" />
      </g>
      <path d="M21 5.536V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-.535" />
    </svg>
  )
}

export default Columns2PlusRightIcon
