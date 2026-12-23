import type { SVGProps } from 'react'

export interface TextAlignJustifyCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two full lines draw in from both ends while the last line is knocked aside; the full ones shoot out until both edges are
// flush and the last line swings past the middle and locks centred.
const css = `
.la-text-align-justify-center:hover .la-text-align-justify-center__top, .la-text-align-justify-center.la-on .la-text-align-justify-center__top { animation: la-text-align-justify-center-top .9s both; }
.la-text-align-justify-center:hover .la-text-align-justify-center__mid, .la-text-align-justify-center.la-on .la-text-align-justify-center__mid { animation: la-text-align-justify-center-mid .9s 50ms both; }
.la-text-align-justify-center:hover .la-text-align-justify-center__low, .la-text-align-justify-center.la-on .la-text-align-justify-center__low { animation: la-text-align-justify-center-low .9s 100ms both; }
@keyframes la-text-align-justify-center-top {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 12 40; stroke-dashoffset: -3; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 11 40; stroke-dashoffset: -3.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-center-mid {
  0% { stroke-dasharray: 19 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34% { stroke-dasharray: 7 40; stroke-dashoffset: -5.5; animation-timing-function: ease-in-out; }
  56% { stroke-dasharray: 6 40; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76%, 100% { stroke-dasharray: 19 40; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-center-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 36% { transform: translateX(-5.9px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60% { transform: translateX(5px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-justify-center .la-text-align-justify-center__top, .la-text-align-justify-center .la-text-align-justify-center__mid, .la-text-align-justify-center .la-text-align-justify-center__low { animation: none !important; } }
`

export function TextAlignJustifyCenterIcon({ size = 24, animate, className, ...props }: TextAlignJustifyCenterIconProps) {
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
      className={`la-text-align-justify-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-justify-center__top" d="M3 5h18" />
      <path className="la-text-align-justify-center__mid" d="M3 12h18" />
      <path className="la-text-align-justify-center__low" d="M7 19h10" />
    </svg>
  )
}

export default TextAlignJustifyCenterIcon
