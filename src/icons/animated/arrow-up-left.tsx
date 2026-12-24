import { type SVGProps } from 'react'

export interface ArrowUpLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in and sent off: the shaft shortens as the arrow pulls back, stretches as the tip shoots off the way it
// points, and the whole arrow glides home.
const css = `
.la-arrow-up-left .la-arrow-up-left__shaft { transform-box: view-box; transform-origin: 6.29px 6.29px; }
.la-arrow-up-left:hover .la-arrow-up-left__arrow, .la-arrow-up-left.la-on .la-arrow-up-left__arrow { animation: la-arrow-up-left-fly .8s both; }
.la-arrow-up-left:hover .la-arrow-up-left__shaft, .la-arrow-up-left.la-on .la-arrow-up-left__shaft { animation: la-arrow-up-left-shaft .8s both; }
@keyframes la-arrow-up-left-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: translate(1.41px, 1.41px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46%, 52% { transform: translate(-2.26px, -2.26px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-arrow-up-left-shaft {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: rotate(45deg) scaleX(0.7) rotate(-45deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34% { transform: rotate(45deg) scaleX(1.2) rotate(-45deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-left .la-arrow-up-left__arrow, .la-arrow-up-left .la-arrow-up-left__shaft { animation: none !important; } }
`

export function ArrowUpLeftIcon({ size = 24, animate, className, ...props }: ArrowUpLeftIconProps) {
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
      className={`la-arrow-up-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-up-left__arrow">
        <path className="la-arrow-up-left__shaft" d="M17 17 7 7" />
        <path d="M7 17V7h10" />
      </g>
    </svg>
  )
}

export default ArrowUpLeftIcon
