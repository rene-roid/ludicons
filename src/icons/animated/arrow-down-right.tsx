import { type SVGProps } from 'react'

export interface ArrowDownRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! It winds back, then jabs twice in its direction, the second jab shorter.
const css = `
.la-arrow-down-right:hover .la-arrow-down-right__arrow, .la-arrow-down-right.la-on .la-arrow-down-right__arrow { animation: la-arrow-down-right-tap .85s both; }
@keyframes la-arrow-down-right-tap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(-1.2px, -1.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  24% { transform: translate(3px, 3px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  40% { transform: translate(-0.45px, -0.45px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  54% { transform: translate(2.1px, 2.1px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  72% { transform: translate(-0.45px, -0.45px); animation-timing-function: ease-in-out; }
  86% { transform: translate(0.15px, 0.15px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-right .la-arrow-down-right__arrow { animation: none !important; } }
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
        <path d="m7 7 10 10" />
        <path d="M17 7v10H7" />
      </g>
    </svg>
  )
}

export default ArrowDownRightIcon
