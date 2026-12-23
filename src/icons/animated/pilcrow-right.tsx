import type { SVGProps } from 'react'

export interface PilcrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow is drawn back like a bow, pushing the paragraph mark back with it, then shoots off to the right and carries the mark
// along, before both ease back to their margin.
const css = `
.la-pilcrow-right:hover .la-pilcrow-right__mark, .la-pilcrow-right.la-on .la-pilcrow-right__mark { animation: la-pilcrow-right-mark 1s both; }
.la-pilcrow-right:hover .la-pilcrow-right__arrow, .la-pilcrow-right.la-on .la-pilcrow-right__arrow { animation: la-pilcrow-right-arrow 1s both; }
.la-pilcrow-right:hover .la-pilcrow-right__shaft, .la-pilcrow-right.la-on .la-pilcrow-right__shaft { animation: la-pilcrow-right-shaft 1s both; }
@keyframes la-pilcrow-right-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { transform: translateX(-2.49px); animation-timing-function: ease-in-out; }
  48% { transform: translateX(-2.9px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62%, 71% { transform: translateX(0.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-pilcrow-right-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { transform: translateX(-3.78px); animation-timing-function: ease-in-out; }
  48% { transform: translateX(-4.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62%, 71% { transform: translateX(0.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-pilcrow-right-shaft {
  0% { stroke-dasharray: 27 60; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30% { stroke-dasharray: 21.88 60; animation-timing-function: ease-in-out; }
  48% { stroke-dasharray: 21.26 60; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62%, 71% { stroke-dasharray: 27 60; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { stroke-dasharray: 27 60; }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow-right .la-pilcrow-right__mark, .la-pilcrow-right .la-pilcrow-right__arrow, .la-pilcrow-right .la-pilcrow-right__shaft { animation: none !important; } }
`

export function PilcrowRightIcon({ size = 24, animate, className, ...props }: PilcrowRightIconProps) {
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
      className={`la-pilcrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pilcrow-right__mark">
        <path d="M10 3v11" />
        <path d="M10 9H7a1 1 0 0 1 0-6h8" />
        <path d="M14 3v11" />
      </g>
      <g className="la-pilcrow-right__arrow">
        <path className="la-pilcrow-right__shaft" d="m18 14 4 4H2" />
        <path d="m22 18-4 4" />
      </g>
    </svg>
  )
}

export default PilcrowRightIcon
