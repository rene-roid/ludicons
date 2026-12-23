import type { SVGProps } from 'react'

export interface TextAlignJustifyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Justified: the lines draw in to ragged lengths on the right, then shoot out one after another until both edges are flush.
const css = `
.la-text-align-justify:hover .la-text-align-justify__top, .la-text-align-justify.la-on .la-text-align-justify__top { animation: la-text-align-justify-top .9s both; }
.la-text-align-justify:hover .la-text-align-justify__mid, .la-text-align-justify.la-on .la-text-align-justify__mid { animation: la-text-align-justify-mid .9s 50ms both; }
.la-text-align-justify:hover .la-text-align-justify__low, .la-text-align-justify.la-on .la-text-align-justify__low { animation: la-text-align-justify-low .9s 100ms both; }
@keyframes la-text-align-justify-top {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 13 40; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 12 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-mid {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 7 40; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 6 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-low {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 10 40; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 9 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-justify .la-text-align-justify__top, .la-text-align-justify .la-text-align-justify__mid, .la-text-align-justify .la-text-align-justify__low { animation: none !important; } }
`

export function TextAlignJustifyIcon({ size = 24, animate, className, ...props }: TextAlignJustifyIconProps) {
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
      className={`la-text-align-justify${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-justify__top" d="M3 5h18" />
      <path className="la-text-align-justify__mid" d="M3 12h18" />
      <path className="la-text-align-justify__low" d="M3 19h18" />
    </svg>
  )
}

export default TextAlignJustifyIcon
