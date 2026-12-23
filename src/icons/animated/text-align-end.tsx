import type { SVGProps } from 'react'

export interface TextAlignEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The text is knocked over to the left margin line by line, winds up, then the lines are slammed one after another against
// the right edge.
const css = `
.la-text-align-end:hover .la-text-align-end__top, .la-text-align-end.la-on .la-text-align-end__top { animation: la-text-align-end-top .9s both; }
.la-text-align-end:hover .la-text-align-end__mid, .la-text-align-end.la-on .la-text-align-end__mid { animation: la-text-align-end-mid .9s 50ms both; }
.la-text-align-end:hover .la-text-align-end__low, .la-text-align-end.la-on .la-text-align-end__low { animation: la-text-align-end-low .9s 100ms both; }
@keyframes la-text-align-end-top {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 13 40; stroke-dashoffset: -5; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 12 40; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@keyframes la-text-align-end-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: translateX(-6.5px); animation-timing-function: ease-in-out; }
  56% { transform: translateX(-7.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@keyframes la-text-align-end-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: translateX(-4.5px); animation-timing-function: ease-in-out; }
  56% { transform: translateX(-5.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-end .la-text-align-end__top, .la-text-align-end .la-text-align-end__mid, .la-text-align-end .la-text-align-end__low { animation: none !important; } }
`

export function TextAlignEndIcon({ size = 24, animate, className, ...props }: TextAlignEndIconProps) {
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
      className={`la-text-align-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-end__top" d="M21 5H3" />
      <path className="la-text-align-end__mid" d="M21 12H9" />
      <path className="la-text-align-end__low" d="M21 19H7" />
    </svg>
  )
}

export default TextAlignEndIcon
