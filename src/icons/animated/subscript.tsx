import type { SVGProps } from 'react'

export interface SubscriptIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The little 2 is lifted up beside the x, hangs for a beat, then drops below the line into its place; the landing kicks the x up.
const css = `
.la-subscript:hover .la-subscript__x, .la-subscript.la-on .la-subscript__x { animation: la-subscript-x 1s both; }
.la-subscript:hover .la-subscript__two, .la-subscript.la-on .la-subscript__two { animation: la-subscript-two 1s both; }
@keyframes la-subscript-x {
  0%, 53% { transform: none; animation-timing-function: ease-out; }
  62%, 66% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-subscript-two {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28% { transform: translateY(-8px); animation-timing-function: ease-in-out; }
  40% { transform: translateY(-9.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-subscript .la-subscript__x, .la-subscript .la-subscript__two { animation: none !important; } }
`

export function SubscriptIcon({ size = 24, animate, className, ...props }: SubscriptIconProps) {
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
      className={`la-subscript${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-subscript__x">
        <path d="m4 5 8 8" />
        <path d="m12 5-8 8" />
      </g>
      <path className="la-subscript__two" d="M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" />
    </svg>
  )
}

export default SubscriptIcon
