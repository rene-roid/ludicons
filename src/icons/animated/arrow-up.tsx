import { type SVGProps } from 'react'

export interface ArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! It winds back, then jabs twice in its direction, the second jab shorter.
const css = `
.la-arrow-up:hover .la-arrow-up__arrow, .la-arrow-up.la-on .la-arrow-up__arrow { animation: la-arrow-up-tap .85s both; }
@keyframes la-arrow-up-tap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(0px, 1.28px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  24% { transform: translate(0px, -3.2px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  40% { transform: translate(0px, 0.48px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  54% { transform: translate(0px, -2.24px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  72% { transform: translate(0px, 0.48px); animation-timing-function: ease-in-out; }
  86% { transform: translate(0px, -0.16px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up .la-arrow-up__arrow { animation: none !important; } }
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
        <path d="m5 12 7-7 7 7" />
        <path d="M12 19V5" />
      </g>
    </svg>
  )
}

export default ArrowUpIcon
