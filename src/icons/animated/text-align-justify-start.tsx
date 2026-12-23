import type { SVGProps } from 'react'

export interface TextAlignJustifyStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Justified, last line left: the lines are knocked over to the right margin, top to bottom; then the two full ones are
// stretched out flush to both edges and the short last one is slammed against the left.
const css = `
.la-text-align-justify-start:hover .la-text-align-justify-start__line-1, .la-text-align-justify-start.la-on .la-text-align-justify-start__line-1 { animation: la-text-align-justify-start-line-1 .9s both; }
.la-text-align-justify-start:hover .la-text-align-justify-start__line-2, .la-text-align-justify-start.la-on .la-text-align-justify-start__line-2 { animation: la-text-align-justify-start-line-2 .9s .05s both; }
.la-text-align-justify-start:hover .la-text-align-justify-start__line-3, .la-text-align-justify-start.la-on .la-text-align-justify-start__line-3 { animation: la-text-align-justify-start-line-3 .9s .1s both; }
@keyframes la-text-align-justify-start-line-1 {
  0% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 0.727 3; stroke-dashoffset: -0.333; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { stroke-dasharray: 0.671 3; stroke-dashoffset: -0.389; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-start-line-2 {
  0% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 0.504 3; stroke-dashoffset: -0.556; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { stroke-dasharray: 0.449 3; stroke-dashoffset: -0.611; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-start-line-3 {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: translateX(8px); animation-timing-function: ease-in-out; }
  56% { transform: translateX(9.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-justify-start .la-text-align-justify-start__line-1, .la-text-align-justify-start .la-text-align-justify-start__line-2, .la-text-align-justify-start .la-text-align-justify-start__line-3 { animation: none !important; } }
`

export function TextAlignJustifyStartIcon({ size = 24, animate, className, ...props }: TextAlignJustifyStartIconProps) {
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
      className={`la-text-align-justify-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-justify-start__line-1" pathLength={1} d="M3 5h18" />
      <path className="la-text-align-justify-start__line-2" pathLength={1} d="M3 12h18" />
      <path className="la-text-align-justify-start__line-3" d="M3 19h10" />
    </svg>
  )
}

export default TextAlignJustifyStartIcon
