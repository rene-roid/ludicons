import { type SVGProps } from 'react'

export interface ArrowDownLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Points the way twice: two quick taps in its direction, the second one shorter, like a "this way" hint.
const css = `
.la-arrow-down-left:hover .la-arrow-down-left__arrow, .la-arrow-down-left.la-on .la-arrow-down-left__arrow { animation: la-arrow-down-left-tap .8s both; }
@keyframes la-arrow-down-left-tap {
  0%, 30%, 62% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  14% { transform: translate(-2.2px, 2.2px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  46% { transform: translate(-1.32px, 1.32px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  78% { transform: translate(0.264px, -0.264px); animation-timing-function: ease-in-out; }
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
