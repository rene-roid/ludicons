import { type SVGProps } from 'react'

export interface ArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Points the way twice: two quick taps in its direction, the second one shorter, like a "this way" hint.
const css = `
.la-arrow-down:hover .la-arrow-down__arrow, .la-arrow-down.la-on .la-arrow-down__arrow { animation: la-arrow-down-tap .8s both; }
@keyframes la-arrow-down-tap {
  0%, 30%, 62% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .4); }
  14% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  46% { transform: translate(0px, 1.7999999999999998px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  78% { transform: translate(0px, -0.36px); animation-timing-function: ease-in-out; }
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
