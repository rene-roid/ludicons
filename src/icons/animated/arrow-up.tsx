import { type SVGProps } from 'react'

export interface ArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in and sent off: the shaft shortens as the arrow pulls back, stretches as the tip shoots off the way it
// points, and the whole arrow glides home.
const css = `
.la-arrow-up .la-arrow-up__shaft { transform-box: view-box; transform-origin: 12px 4px; }
.la-arrow-up:hover .la-arrow-up__arrow, .la-arrow-up.la-on .la-arrow-up__arrow { animation: la-arrow-up-fly .8s both; }
.la-arrow-up:hover .la-arrow-up__shaft, .la-arrow-up.la-on .la-arrow-up__shaft { animation: la-arrow-up-shaft .8s both; }
@keyframes la-arrow-up-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46%, 52% { transform: translate(0px, -3.2px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-arrow-up-shaft {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24% { transform: scaleY(0.7); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34% { transform: scaleY(1.2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up .la-arrow-up__arrow, .la-arrow-up .la-arrow-up__shaft { animation: none !important; } }
`

export function ArrowUpIcon({ size = 24, animate, className, ...props }: ArrowUpIconProps) {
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
      className={`la-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-up__arrow">
        <path className="la-arrow-up__shaft" d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </g>
    </svg>
  )
}

export default ArrowUpIcon
