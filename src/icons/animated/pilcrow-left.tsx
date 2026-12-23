import type { SVGProps } from 'react'

export interface PilcrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow is drawn back like a bow, pushing the paragraph mark back with it, then shoots off to the left and carries the mark
// along, before both ease back to their margin.
const css = `
.la-pilcrow-left:hover .la-pilcrow-left__mark, .la-pilcrow-left.la-on .la-pilcrow-left__mark { animation: la-pilcrow-left-mark 1s both; }
.la-pilcrow-left:hover .la-pilcrow-left__arrow, .la-pilcrow-left.la-on .la-pilcrow-left__arrow { animation: la-pilcrow-left-arrow 1s both; }
.la-pilcrow-left:hover .la-pilcrow-left__shaft, .la-pilcrow-left.la-on .la-pilcrow-left__shaft { animation: la-pilcrow-left-shaft 1s both; }
@keyframes la-pilcrow-left-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { transform: translateX(2.49px); animation-timing-function: ease-in-out; }
  48% { transform: translateX(2.9px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62%, 71% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-pilcrow-left-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { transform: translateX(6.88px); animation-timing-function: ease-in-out; }
  48% { transform: translateX(8px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62%, 71% { transform: translateX(-0.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-pilcrow-left-shaft {
  0% { stroke-dasharray: 27 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { stroke-dasharray: 20.12 60; stroke-dashoffset: -6.88; animation-timing-function: ease-in-out; }
  48% { stroke-dasharray: 19 60; stroke-dashoffset: -8; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62%, 71% { stroke-dasharray: 27 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { stroke-dasharray: 27 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow-left .la-pilcrow-left__mark, .la-pilcrow-left .la-pilcrow-left__arrow, .la-pilcrow-left .la-pilcrow-left__shaft { animation: none !important; } }
`

export function PilcrowLeftIcon({ size = 24, animate, className, ...props }: PilcrowLeftIconProps) {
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
      className={`la-pilcrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pilcrow-left__mark">
        <path d="M14 3v11" />
        <path d="M14 9h-3a3 3 0 0 1 0-6h9" />
        <path d="M18 3v11" />
      </g>
      <g className="la-pilcrow-left__arrow">
        <path className="la-pilcrow-left__shaft" d="M22 18H2l4-4" />
        <path d="m6 22-4-4" />
      </g>
    </svg>
  )
}

export default PilcrowLeftIcon
