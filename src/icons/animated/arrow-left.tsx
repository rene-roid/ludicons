import { type SVGProps } from 'react'

export interface ArrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way! It winds back, then jabs twice in its direction, the second jab shorter.
const css = `
.la-arrow-left:hover .la-arrow-left__arrow, .la-arrow-left.la-on .la-arrow-left__arrow { animation: la-arrow-left-tap .85s both; }
@keyframes la-arrow-left-tap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translate(1.28px, 0px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  24% { transform: translate(-3.2px, 0px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  40% { transform: translate(0.48px, 0px); animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  54% { transform: translate(-2.24px, 0px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  72% { transform: translate(0.48px, 0px); animation-timing-function: ease-in-out; }
  86% { transform: translate(-0.16px, 0px); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-left .la-arrow-left__arrow { animation: none !important; } }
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
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
      </g>
    </svg>
  )
}

export default ArrowLeftIcon
