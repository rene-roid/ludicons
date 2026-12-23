import type { SVGProps } from 'react'

export interface ShieldXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Duel: the face is wiped clean, then a blade slashes across the shield from the right and again from the left, each cut
// leaving one stroke of the X and knocking the shield back.
const css = `
.la-shield-x { overflow: visible; }
.la-shield-x .la-shield-x__fx-slash-a { opacity: 0; }
.la-shield-x .la-shield-x__fx-slash-b { opacity: 0; }
.la-shield-x:hover .la-shield-x__guard, .la-shield-x.la-on .la-shield-x__guard { animation: la-shield-x-guard 1s both; }
.la-shield-x:hover .la-shield-x__mark-a, .la-shield-x.la-on .la-shield-x__mark-a { animation: la-shield-x-mark-a 1s both; }
.la-shield-x:hover .la-shield-x__mark-b, .la-shield-x.la-on .la-shield-x__mark-b { animation: la-shield-x-mark-b 1s both; }
.la-shield-x:hover .la-shield-x__fx-slash-a, .la-shield-x.la-on .la-shield-x__fx-slash-a { animation: la-shield-x-fx-slash-a 1s both; }
.la-shield-x:hover .la-shield-x__fx-slash-b, .la-shield-x.la-on .la-shield-x__fx-slash-b { animation: la-shield-x-fx-slash-b 1s both; }
@keyframes la-shield-x-guard {
  0% { transform: none; animation-timing-function: steps(1, end); }
  27% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  44% { transform: none; animation-timing-function: steps(1, end); }
  59% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-shield-x-mark-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.65; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-x-mark-b {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.65; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-x-fx-slash-a {
  0% { opacity: 0; stroke-dasharray: .55 3; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .55 3; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  36% { opacity: 1; stroke-dasharray: .55 3; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  36.1%, 100% { opacity: 0; stroke-dasharray: .55 3; stroke-dashoffset: -.9; }
}
@keyframes la-shield-x-fx-slash-b {
  0% { opacity: 0; stroke-dasharray: .55 3; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: .55 3; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  68% { opacity: 1; stroke-dasharray: .55 3; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; stroke-dasharray: .55 3; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-x .la-shield-x__guard, .la-shield-x .la-shield-x__mark-a, .la-shield-x .la-shield-x__mark-b, .la-shield-x .la-shield-x__fx-slash-a, .la-shield-x .la-shield-x__fx-slash-b { animation: none !important; } }
`

export function ShieldXIcon({ size = 24, animate, className, ...props }: ShieldXIconProps) {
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
      className={`la-shield-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-x__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-x__mark-a" d="m14.5 9.5-5 5" pathLength={1} />
        <path className="la-shield-x__mark-b" d="m9.5 9.5 5 5" pathLength={1} />
      </g>
      <path className="la-shield-x__fx-slash-a" d="M25-1-1 25" pathLength={1} />
      <path className="la-shield-x__fx-slash-b" d="m-1-1 26 26" pathLength={1} />
    </svg>
  )
}

export default ShieldXIcon
