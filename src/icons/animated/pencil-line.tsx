import type { SVGProps } from 'react'

export interface PencilLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out and in again: the pencil is flipped over and its rubber end scrubs the line away in two strokes, then it is
// twirled on round to its point, rules the line out afresh and swings back to its place.
const css = `
.la-pencil-line .la-pencil-line__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-line:hover .la-pencil-line__pencil, .la-pencil-line.la-on .la-pencil-line__pencil { animation: la-pencil-line-pencil 1.2s both; }
.la-pencil-line:hover .la-pencil-line__line, .la-pencil-line.la-on .la-pencil-line__line { animation: la-pencil-line-line 1.2s both; }
@keyframes la-pencil-line-pencil {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  2% { transform: translate(3.97px, -1.28px) rotate(-9.9deg) scale(0.748); stroke-width: 2.67px; animation-timing-function: linear; }
  4% { transform: translate(9.17px, -1.08px) rotate(-36.1deg) scale(0.644); stroke-width: 3.11px; animation-timing-function: linear; }
  5.9% { transform: translate(16.05px, -1.42px) rotate(-73.1deg) scale(0.705); stroke-width: 2.84px; animation-timing-function: linear; }
  7.9% { transform: translate(17.79px, -6.84px) rotate(-115.5deg) scale(0.669); stroke-width: 2.99px; animation-timing-function: linear; }
  9.9% { transform: translate(17.76px, -13.44px) rotate(-157.9deg) scale(0.682); stroke-width: 2.93px; animation-timing-function: linear; }
  11.9% { transform: translate(17.65px, -18.05px) rotate(-194.9deg) scale(0.716); stroke-width: 2.79px; animation-timing-function: linear; }
  13.9% { transform: translate(17.09px, -18.28px) rotate(-221.1deg) scale(0.639); stroke-width: 3.13px; animation-timing-function: linear; }
  15.8% { transform: translate(15.88px, -19.41px) rotate(-231deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25% { transform: translate(5px, -18.17px) rotate(-247deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.8% { transform: translate(11.57px, -19.11px) rotate(-237deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.3% { transform: translate(2.91px, -17.92px) rotate(-249deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  39.8% { transform: translate(2.42px, -17.48px) rotate(-254.7deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  41.3% { transform: translate(1.36px, -15.95px) rotate(-269.6deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  42.7% { transform: translate(1.06px, -13px) rotate(-290.8deg) scale(0.687); stroke-width: 2.91px; animation-timing-function: linear; }
  44.2% { transform: translate(1.11px, -9.16px) rotate(-315deg) scale(0.638); stroke-width: 3.14px; animation-timing-function: linear; }
  45.6% { transform: translate(1.26px, -5.32px) rotate(-339.2deg) scale(0.687); stroke-width: 2.91px; animation-timing-function: linear; }
  47.1% { transform: translate(4.77px, -2.37px) rotate(-360.4deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  48.5% { transform: translate(8.59px, -0.9px) rotate(-375.3deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  50% { transform: translate(10.4px, -0.4px) rotate(-381deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: steps(1, end); }
  50.1% { transform: translate(10.4px, -0.4px) rotate(-21deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.8% { transform: translate(18px, -0.4px) rotate(-47deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: steps(1, end); }
  73.3% { transform: translate(18px, -0.4px) rotate(-47deg) scale(0.7); stroke-width: 2.86px; animation-timing-function: linear; }
  75.9% { transform: translate(17.23px, -0.38px) rotate(-45deg) scale(0.713); stroke-width: 2.81px; animation-timing-function: linear; }
  78.5% { transform: translate(15.19px, -0.34px) rotate(-39.7deg) scale(0.747); stroke-width: 2.68px; animation-timing-function: linear; }
  81.1% { transform: translate(12.3px, -0.27px) rotate(-32.1deg) scale(0.77); stroke-width: 2.6px; animation-timing-function: linear; }
  83.8% { transform: translate(9px, -0.2px) rotate(-23.5deg) scale(0.805); stroke-width: 2.48px; animation-timing-function: linear; }
  86.4% { transform: translate(5.7px, -0.13px) rotate(-14.9deg) scale(0.862); stroke-width: 2.32px; animation-timing-function: linear; }
  89% { transform: translate(2.81px, -0.06px) rotate(-7.3deg) scale(0.933); stroke-width: 2.14px; animation-timing-function: linear; }
  91.6% { transform: translate(0.77px, -0.02px) rotate(-2deg) scale(0.987); stroke-width: 2.03px; animation-timing-function: linear; }
  94.2% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pencil-line-line {
  0% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  15.8% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25% { opacity: 1; stroke-dasharray: .22 3; animation-timing-function: steps(1, end); }
  31.7% { opacity: 1; stroke-dasharray: .22 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.1% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: steps(1, end); }
  37.5% { opacity: 0; stroke-dasharray: .02 3; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: .02 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.8% { opacity: 1; stroke-dasharray: 1.05 3; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-line .la-pencil-line__pencil, .la-pencil-line .la-pencil-line__line { animation: none !important; } }
`

export function PencilLineIcon({ size = 24, animate, className, ...props }: PencilLineIconProps) {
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
      className={`la-pencil-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pencil-line__line" pathLength={1} d="M13 21h8" />
      <g className="la-pencil-line__pencil">
        <path d="m15 5 4 4" />
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      </g>
    </svg>
  )
}

export default PencilLineIcon
