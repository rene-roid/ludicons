import { type SVGProps } from 'react'

export interface ArrowDownRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in and sent off: the shaft shortens as the arrow pulls back, stretches as the tip shoots off the way it
// points, and the whole arrow glides home.
const css = `
.la-arrow-down-right .la-arrow-down-right__shaft { transform-box: view-box; transform-origin: 17.71px 17.71px; }
.la-arrow-down-right:hover .la-arrow-down-right__arrow, .la-arrow-down-right.la-on .la-arrow-down-right__arrow { animation: la-arrow-down-right-fly .8s both; }
.la-arrow-down-right:hover .la-arrow-down-right__shaft, .la-arrow-down-right.la-on .la-arrow-down-right__shaft { animation: la-arrow-down-right-shaft .8s both; }
@keyframes la-arrow-down-right-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: translate(-1.41px, -1.41px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46%, 52% { transform: translate(2.26px, 2.26px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-arrow-down-right-shaft {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: rotate(45deg) scaleX(0.7) rotate(-45deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34% { transform: rotate(45deg) scaleX(1.2) rotate(-45deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-right .la-arrow-down-right__arrow, .la-arrow-down-right .la-arrow-down-right__shaft { animation: none !important; } }
`

export function ArrowDownRightIcon({ size = 24, animate, className, ...props }: ArrowDownRightIconProps) {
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
      className={`la-arrow-down-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-right__arrow">
        <path className="la-arrow-down-right__shaft" d="m7 7 10 10" />
        <path d="M17 7v10H7" />
      </g>
    </svg>
  )
}

export default ArrowDownRightIcon
