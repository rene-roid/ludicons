import { type SVGProps } from 'react'

export interface ArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in and sent off: the shaft shortens as the arrow pulls back, stretches as the tip shoots off the way it
// points, and the whole arrow glides home.
const css = `
.la-arrow-left .la-arrow-left__shaft { transform-box: view-box; transform-origin: 4px 12px; }
.la-arrow-left:hover .la-arrow-left__arrow, .la-arrow-left.la-on .la-arrow-left__arrow { animation: la-arrow-left-fly .8s both; }
.la-arrow-left:hover .la-arrow-left__shaft, .la-arrow-left.la-on .la-arrow-left__shaft { animation: la-arrow-left-shaft .8s both; }
@keyframes la-arrow-left-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46%, 52% { transform: translate(-3.2px, 0px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-arrow-left-shaft {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: scaleX(0.7); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34% { transform: scaleX(1.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-left .la-arrow-left__arrow, .la-arrow-left .la-arrow-left__shaft { animation: none !important; } }
`

export function ArrowLeftIcon({ size = 24, animate, className, ...props }: ArrowLeftIconProps) {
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
      className={`la-arrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-left__arrow">
        <path className="la-arrow-left__shaft" d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </g>
    </svg>
  )
}

export default ArrowLeftIcon
