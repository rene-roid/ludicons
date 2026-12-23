import type { SVGProps } from 'react'

export interface TextAlignStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Left aligned: the lines are knocked over to the right margin, top to bottom, then slammed one after another against
// the left edge.
const css = `
.la-text-align-start:hover .la-text-align-start__line-1, .la-text-align-start.la-on .la-text-align-start__line-1 { animation: la-text-align-start-line-1 .9s both; }
.la-text-align-start:hover .la-text-align-start__line-2, .la-text-align-start.la-on .la-text-align-start__line-2 { animation: la-text-align-start-line-2 .9s .05s both; }
.la-text-align-start:hover .la-text-align-start__line-3, .la-text-align-start.la-on .la-text-align-start__line-3 { animation: la-text-align-start-line-3 .9s .1s both; }
@keyframes la-text-align-start-line-1 {
  0% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 0.727 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56% { stroke-dasharray: 0.671 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@keyframes la-text-align-start-line-2 {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: translateX(6.5px); animation-timing-function: ease-in-out; }
  56% { transform: translateX(7.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@keyframes la-text-align-start-line-3 {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: translateX(4.5px); animation-timing-function: ease-in-out; }
  56% { transform: translateX(5.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-start .la-text-align-start__line-1, .la-text-align-start .la-text-align-start__line-2, .la-text-align-start .la-text-align-start__line-3 { animation: none !important; } }
`

export function TextAlignStartIcon({ size = 24, animate, className, ...props }: TextAlignStartIconProps) {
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
      className={`la-text-align-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-start__line-1" pathLength={1} d="M21 5H3" />
      <path className="la-text-align-start__line-2" d="M15 12H3" />
      <path className="la-text-align-start__line-3" d="M17 19H3" />
    </svg>
  )
}

export default TextAlignStartIcon
