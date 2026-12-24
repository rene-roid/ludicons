import type { SVGProps } from 'react'

export interface SquarePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It writes: the pen reaches down to the left, writes a wavy line across the page, tipping upright as its hand
// travels, its tip riding the ink all the way; then the line runs off behind the pen as it swings back to its place.
const css = `
.la-square-pen .la-square-pen__pen { transform-box: view-box; transform-origin: 20.4px 3.6px; }
.la-square-pen .la-square-pen__fx-ink { opacity: 0; }
.la-square-pen:hover .la-square-pen__pen, .la-square-pen.la-on .la-square-pen__pen { animation: la-square-pen-write 1.15s both; }
.la-square-pen:hover .la-square-pen__fx-ink, .la-square-pen.la-on .la-square-pen__fx-ink { animation: la-square-pen-ink 1.15s both; }
@keyframes la-square-pen-write {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: translate(-1.90px, 1.20px) rotate(0.0deg); animation-timing-function: linear; }
  17.2% { transform: translate(-1.65px, 0.39px) rotate(-1.2deg); animation-timing-function: linear; }
  20.3% { transform: translate(-1.41px, -0.09px) rotate(-2.3deg); animation-timing-function: linear; }
  23.5% { transform: translate(-1.17px, -0.09px) rotate(-3.5deg); animation-timing-function: linear; }
  26.7% { transform: translate(-0.93px, 0.25px) rotate(-4.7deg); animation-timing-function: linear; }
  29.8% { transform: translate(-0.70px, 0.59px) rotate(-5.8deg); animation-timing-function: linear; }
  33% { transform: translate(-0.48px, 0.60px) rotate(-7.0deg); animation-timing-function: linear; }
  36.2% { transform: translate(-0.26px, 0.16px) rotate(-8.2deg); animation-timing-function: linear; }
  39.3% { transform: translate(-0.04px, -0.62px) rotate(-9.3deg); animation-timing-function: linear; }
  42.5% { transform: translate(0.17px, -1.38px) rotate(-10.5deg); animation-timing-function: linear; }
  45.7% { transform: translate(0.38px, -1.82px) rotate(-11.7deg); animation-timing-function: linear; }
  48.8% { transform: translate(0.59px, -1.77px) rotate(-12.8deg); animation-timing-function: linear; }
  52%, 63% { transform: translate(0.79px, -1.39px) rotate(-14.0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-square-pen-ink {
  0%, 13.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.050; animation-timing-function: linear; }
  17.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.950; animation-timing-function: linear; }
  20.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.875; animation-timing-function: linear; }
  23.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.800; animation-timing-function: linear; }
  26.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.700; animation-timing-function: linear; }
  29.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.600; animation-timing-function: linear; }
  33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.525; animation-timing-function: linear; }
  36.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.450; animation-timing-function: linear; }
  39.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.350; animation-timing-function: linear; }
  42.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.250; animation-timing-function: linear; }
  45.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.175; animation-timing-function: linear; }
  48.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.100; animation-timing-function: linear; }
  52%, 60% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; }
}
@media (prefers-reduced-motion: reduce) { .la-square-pen .la-square-pen__pen, .la-square-pen .la-square-pen__fx-ink { animation: none !important; } }
`

export function SquarePenIcon({ size = 24, animate, className, ...props }: SquarePenIconProps) {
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
      className={`la-square-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path className="la-square-pen__fx-ink" pathLength={1} d="M6.3 17q1 -1.6 2 0t2 0t2 0" />
      <path className="la-square-pen__pen" d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
    </svg>
  )
}

export default SquarePenIcon
