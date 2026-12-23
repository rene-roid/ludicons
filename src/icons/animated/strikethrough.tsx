import type { SVGProps } from 'react'

export interface StrikethroughIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The strike is pulled back out of the S, which closes up whole and leans away; it winds up as a short dash on the left, then rips through the
// letter and drags it along to the right before it eases back.
const css = `
.la-strikethrough .la-strikethrough__fx-spine { opacity: 0; }
.la-strikethrough:hover .la-strikethrough__letter, .la-strikethrough.la-on .la-strikethrough__letter { animation: la-strikethrough-letter 1s both; }
.la-strikethrough:hover .la-strikethrough__fx-spine, .la-strikethrough.la-on .la-strikethrough__fx-spine { animation: la-strikethrough-spine 1s steps(1, end) both; }
.la-strikethrough:hover .la-strikethrough__line, .la-strikethrough.la-on .la-strikethrough__line { animation: la-strikethrough-line 1s both; }
@keyframes la-strikethrough-letter {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  26%, 48% { transform: translateX(1.5px); animation-timing-function: ease-out; }
  56%, 65% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-strikethrough-spine {
  0%, 10% { opacity: 0; }
  10.1%, 53.5% { opacity: 1; }
  53.6%, 100% { opacity: 0; }
}
@keyframes la-strikethrough-line {
  0% { transform: none; stroke-dasharray: 17 40; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24% { transform: translateX(-1.5px); stroke-dasharray: 2.5 40; animation-timing-function: ease-in-out; }
  44% { transform: translateX(-2.5px); stroke-dasharray: 2 40; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 100% { transform: none; stroke-dasharray: 17 40; }
}
@media (prefers-reduced-motion: reduce) { .la-strikethrough .la-strikethrough__letter, .la-strikethrough .la-strikethrough__fx-spine, .la-strikethrough .la-strikethrough__line { animation: none !important; } }
`

export function StrikethroughIcon({ size = 24, animate, className, ...props }: StrikethroughIconProps) {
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
      className={`la-strikethrough${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-strikethrough__letter">
        <path d="M16 4H9a3 3 0 0 0-2.83 4" />
        <path d="M14 12a4 4 0 0 1 0 8H6" />
        <path className="la-strikethrough__fx-spine" d="M6.17 8C7 10.6 9 12 14 12" />
      </g>
      <line className="la-strikethrough__line" x1="4" x2="20" y1="12" y2="12" />
    </svg>
  )
}

export default StrikethroughIcon
