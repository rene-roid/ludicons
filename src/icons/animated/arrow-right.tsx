import { type SVGProps } from 'react'

export interface ArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! It winds back, then jabs twice in its direction, the second jab shorter.
const css = `
.la-arrow-right:hover .la-arrow-right__arrow, .la-arrow-right.la-on .la-arrow-right__arrow { animation: la-arrow-right-tap .85s both; }
@keyframes la-arrow-right-tap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(-1.28px, 0px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  24% { transform: translate(3.2px, 0px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  40% { transform: translate(-0.48px, 0px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  54% { transform: translate(2.24px, 0px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  72% { transform: translate(-0.48px, 0px); animation-timing-function: ease-in-out; }
  86% { transform: translate(0.16px, 0px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-right .la-arrow-right__arrow { animation: none !important; } }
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
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </g>
    </svg>
  )
}

export default ArrowRightIcon
