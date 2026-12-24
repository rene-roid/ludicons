import { type SVGProps } from 'react'

export interface ArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in and sent off: the shaft shortens as the arrow pulls back, stretches as the tip shoots off the way it
// points, and the whole arrow glides home.
const css = `
.la-arrow-right .la-arrow-right__shaft { transform-box: view-box; transform-origin: 20px 12px; }
.la-arrow-right:hover .la-arrow-right__arrow, .la-arrow-right.la-on .la-arrow-right__arrow { animation: la-arrow-right-fly .8s both; }
.la-arrow-right:hover .la-arrow-right__shaft, .la-arrow-right.la-on .la-arrow-right__shaft { animation: la-arrow-right-shaft .8s both; }
@keyframes la-arrow-right-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46%, 52% { transform: translate(3.2px, 0px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-arrow-right-shaft {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: scaleX(0.7); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34% { transform: scaleX(1.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-right .la-arrow-right__arrow, .la-arrow-right .la-arrow-right__shaft { animation: none !important; } }
`

export function ArrowRightIcon({ size = 24, animate, className, ...props }: ArrowRightIconProps) {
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
      className={`la-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-right__arrow">
        <path className="la-arrow-right__shaft" d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </g>
    </svg>
  )
}

export default ArrowRightIcon
