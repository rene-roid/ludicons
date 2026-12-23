import type { SVGProps } from 'react'

export interface SquareAxisVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cut in two: the axis draws back to its top end while the two halves reach out to each other and close into one whole square;
// then the axis slices down through it like a blade and the halves spring apart, jump clear of it and ease back.
// The missing stretches of the square are stand-in arms, each hidden inside its half's round cap when short.
const css = `
.la-square-axis-vertical .la-square-axis-vertical__fx-arm { opacity: 0; }
.la-square-axis-vertical:hover .la-square-axis-vertical__a, .la-square-axis-vertical.la-on .la-square-axis-vertical__a { animation: la-square-axis-vertical-part-a 1.1s both; }
.la-square-axis-vertical:hover .la-square-axis-vertical__b, .la-square-axis-vertical.la-on .la-square-axis-vertical__b { animation: la-square-axis-vertical-part-b 1.1s both; }
.la-square-axis-vertical:hover .la-square-axis-vertical__fx-arm, .la-square-axis-vertical.la-on .la-square-axis-vertical__fx-arm { animation: la-square-axis-vertical-close 1.1s both; }
.la-square-axis-vertical:hover .la-square-axis-vertical__axis, .la-square-axis-vertical.la-on .la-square-axis-vertical__axis { animation: la-square-axis-vertical-cut 1.1s both; }
@keyframes la-square-axis-vertical-part-a {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: translateX(-2px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-axis-vertical-part-b {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 64% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-square-axis-vertical-close {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 48% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@keyframes la-square-axis-vertical-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  21% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  38% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-axis-vertical .la-square-axis-vertical__a, .la-square-axis-vertical .la-square-axis-vertical__b, .la-square-axis-vertical .la-square-axis-vertical__fx-arm, .la-square-axis-vertical .la-square-axis-vertical__axis { animation: none !important; } }
`

export function SquareAxisVerticalIcon({ size = 24, animate, className, ...props }: SquareAxisVerticalIconProps) {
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
      className={`la-square-axis-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-axis-vertical__axis" pathLength={1} d="M12 2v20" />
      <g className="la-square-axis-vertical__a">
        <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
        <path className="la-square-axis-vertical__fx-arm" pathLength={1} d="M8 3H12" />
        <path className="la-square-axis-vertical__fx-arm" pathLength={1} d="M8 21H12" />
      </g>
      <g className="la-square-axis-vertical__b">
        <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
        <path className="la-square-axis-vertical__fx-arm" pathLength={1} d="M16 3H12" />
        <path className="la-square-axis-vertical__fx-arm" pathLength={1} d="M16 21H12" />
      </g>
    </svg>
  )
}

export default SquareAxisVerticalIcon
