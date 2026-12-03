import { type SVGProps } from 'react'

export interface ArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! It winds back, then jabs twice in its direction, the second jab shorter.
const css = `
.la-arrow-down:hover .la-arrow-down__arrow, .la-arrow-down.la-on .la-arrow-down__arrow { animation: la-arrow-down-tap .85s both; }
@keyframes la-arrow-down-tap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(0px, -1.2800000000000002px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  24% { transform: translate(0px, 3.2px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  40% { transform: translate(0px, -0.48px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  54% { transform: translate(0px, 2.2399999999999998px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  72% { transform: translate(0px, -0.48px); animation-timing-function: ease-in-out; }
  86% { transform: translate(0px, 0.16000000000000003px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down .la-arrow-down__arrow { animation: none !important; } }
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
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </g>
    </svg>
  )
}

export default ArrowDownIcon
