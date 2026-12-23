import type { SVGProps } from 'react'

export interface SquareBottomDashedScissorsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut out: the scissors open wide while the dashed bottom edge heals into one whole line, then snip twice, and each snip
// cuts it: the first opens the middle gap, the second the two outer ones. The blades turn about their crossing point.
const css = `
.la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__down, .la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__up { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__fx-mid, .la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__fx-side { opacity: 0; }
.la-square-bottom-dashed-scissors:hover .la-square-bottom-dashed-scissors__down, .la-square-bottom-dashed-scissors.la-on .la-square-bottom-dashed-scissors__down { animation: la-square-bottom-dashed-scissors-snip-down 1.1s both; }
.la-square-bottom-dashed-scissors:hover .la-square-bottom-dashed-scissors__up, .la-square-bottom-dashed-scissors.la-on .la-square-bottom-dashed-scissors__up { animation: la-square-bottom-dashed-scissors-snip-up 1.1s both; }
.la-square-bottom-dashed-scissors:hover .la-square-bottom-dashed-scissors__fx-mid, .la-square-bottom-dashed-scissors.la-on .la-square-bottom-dashed-scissors__fx-mid { animation: la-square-bottom-dashed-scissors-cut-mid 1.1s both; }
.la-square-bottom-dashed-scissors:hover .la-square-bottom-dashed-scissors__fx-side, .la-square-bottom-dashed-scissors.la-on .la-square-bottom-dashed-scissors__fx-side { animation: la-square-bottom-dashed-scissors-cut-side 1.1s both; }
@keyframes la-square-bottom-dashed-scissors-snip-down {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 34% { transform: rotate(13deg); animation-timing-function: ease-in-out; }
  52% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 71% { transform: rotate(13deg); animation-timing-function: ease-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-bottom-dashed-scissors-snip-up {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 34% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  52% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 71% { transform: rotate(-13deg); animation-timing-function: ease-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-bottom-dashed-scissors-cut-mid {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: ease-in-out; }
  17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  29%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-square-bottom-dashed-scissors-cut-side {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: ease-in-out; }
  17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__down, .la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__up, .la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__fx-mid, .la-square-bottom-dashed-scissors .la-square-bottom-dashed-scissors__fx-side { animation: none !important; } }
`

export function SquareBottomDashedScissorsIcon({ size = 24, animate, className, ...props }: SquareBottomDashedScissorsIconProps) {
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
      className={`la-square-bottom-dashed-scissors${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 21h1" />
      <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
      <path d="M9 21h1" />
      <path className="la-square-bottom-dashed-scissors__fx-side" pathLength={1} d="M5 21h4" />
      <path className="la-square-bottom-dashed-scissors__fx-mid" pathLength={1} d="M10 21h4" />
      <path className="la-square-bottom-dashed-scissors__fx-side" pathLength={1} d="M19 21h-4" />
      <g className="la-square-bottom-dashed-scissors__up">
        <path d="M9.56 9.56 12 12" />
        <path d="m17 17-2.18-2.18" />
        <circle cx="8.5" cy="8.5" r="1.5" />
      </g>
      <g className="la-square-bottom-dashed-scissors__down">
        <path d="M9.56 14.44 17 7" />
        <circle cx="8.5" cy="15.5" r="1.5" />
      </g>
    </svg>
  )
}

export default SquareBottomDashedScissorsIcon
