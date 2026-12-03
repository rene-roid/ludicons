import { type SVGProps } from 'react'

export interface ArrowDownLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! It winds back, then jabs twice in its direction, the second jab shorter.
const css = `
.la-arrow-down-left:hover .la-arrow-down-left__arrow, .la-arrow-down-left.la-on .la-arrow-down-left__arrow { animation: la-arrow-down-left-tap .85s both; }
@keyframes la-arrow-down-left-tap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(1.2000000000000002px, -1.2000000000000002px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  24% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  40% { transform: translate(0.44999999999999996px, -0.44999999999999996px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  54% { transform: translate(-2.0999999999999996px, 2.0999999999999996px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  72% { transform: translate(0.44999999999999996px, -0.44999999999999996px); animation-timing-function: ease-in-out; }
  86% { transform: translate(-0.15000000000000002px, 0.15000000000000002px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-left .la-arrow-down-left__arrow { animation: none !important; } }
`

export function ArrowDownLeftIcon({ size = 24, animate, className, ...props }: ArrowDownLeftIconProps) {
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
      className={`la-arrow-down-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-arrow-down-left__arrow">
        <path d="M17 7 7 17" />
        <path d="M17 17H7V7" />
      </g>
    </svg>
  )
}

export default ArrowDownLeftIcon
