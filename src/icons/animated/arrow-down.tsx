import { type SVGProps } from 'react'

export interface ArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in and sent off: the shaft shortens as the arrow pulls back, stretches as the tip shoots off the way it
// points, and the whole arrow glides home.
const css = `
.la-arrow-down .la-arrow-down__shaft { transform-box: view-box; transform-origin: 12px 20px; }
.la-arrow-down:hover .la-arrow-down__arrow, .la-arrow-down.la-on .la-arrow-down__arrow { animation: la-arrow-down-fly .8s both; }
.la-arrow-down:hover .la-arrow-down__shaft, .la-arrow-down.la-on .la-arrow-down__shaft { animation: la-arrow-down-shaft .8s both; }
@keyframes la-arrow-down-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46%, 52% { transform: translate(0px, 3.2px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-arrow-down-shaft {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: scaleY(0.7); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34% { transform: scaleY(1.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down .la-arrow-down__arrow, .la-arrow-down .la-arrow-down__shaft { animation: none !important; } }
`

export function ArrowDownIcon({ size = 24, animate, className, ...props }: ArrowDownIconProps) {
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
      className={`la-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down__arrow">
        <path className="la-arrow-down__shaft" d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </g>
    </svg>
  )
}

export default ArrowDownIcon
