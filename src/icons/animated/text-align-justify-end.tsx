import type { SVGProps } from 'react'

export interface TextAlignJustifyEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two full lines draw in to ragged lengths and the last line is knocked over to the left margin; then, one after another,
// they are all slammed against the right edge until it is flush.
const css = `
.la-text-align-justify-end:hover .la-text-align-justify-end__top, .la-text-align-justify-end.la-on .la-text-align-justify-end__top { animation: la-text-align-justify-end-top .9s both; }
.la-text-align-justify-end:hover .la-text-align-justify-end__mid, .la-text-align-justify-end.la-on .la-text-align-justify-end__mid { animation: la-text-align-justify-end-mid .9s 50ms both; }
.la-text-align-justify-end:hover .la-text-align-justify-end__low, .la-text-align-justify-end.la-on .la-text-align-justify-end__low { animation: la-text-align-justify-end-low .9s 100ms both; }
@keyframes la-text-align-justify-end-top {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 13 40; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 12 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-end-mid {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 9 40; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 8 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-end-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { transform: translateX(-8px); animation-timing-function: ease-in-out; }
  56% { transform: translateX(-9.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-justify-end .la-text-align-justify-end__top, .la-text-align-justify-end .la-text-align-justify-end__mid, .la-text-align-justify-end .la-text-align-justify-end__low { animation: none !important; } }
`

export function TextAlignJustifyEndIcon({ size = 24, animate, className, ...props }: TextAlignJustifyEndIconProps) {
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
      className={`la-text-align-justify-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-justify-end__top" d="M3 5h18" />
      <path className="la-text-align-justify-end__mid" d="M3 12h18" />
      <path className="la-text-align-justify-end__low" d="M11 19h10" />
    </svg>
  )
}

export default TextAlignJustifyEndIcon
