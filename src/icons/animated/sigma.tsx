import type { SVGProps } from 'react'

export interface SigmaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding it all up: the sigma opens tall to take everything in, then its top and bottom clamp together like a jack, the waist
// pushed forward between them, holds the total, and cranks back up to its height.
// The parts are stand-ins for the one-path letter, moved as a rigid linkage (computed), so the joints never come apart.
const css = `
.la-sigma .la-sigma__fx-jack, .la-sigma .la-sigma__fx-top, .la-sigma .la-sigma__fx-foot, .la-sigma .la-sigma__fx-upper, .la-sigma .la-sigma__fx-lower { opacity: 0; }
.la-sigma .la-sigma__fx-upper { transform-box: view-box; transform-origin: 6.1px 4.8px; }
.la-sigma .la-sigma__fx-lower { transform-box: view-box; transform-origin: 6.1px 19.2px; }
.la-sigma:hover .la-sigma__sigma, .la-sigma.la-on .la-sigma__sigma { animation: la-sigma-hide 1.1s steps(1, end) both; }
.la-sigma:hover .la-sigma__fx-jack, .la-sigma.la-on .la-sigma__fx-jack { animation: la-sigma-show 1.1s steps(1, end) both; }
.la-sigma:hover .la-sigma__fx-top, .la-sigma.la-on .la-sigma__fx-top { animation: la-sigma-top 1.1s both; }
.la-sigma:hover .la-sigma__fx-foot, .la-sigma.la-on .la-sigma__fx-foot { animation: la-sigma-foot 1.1s both; }
.la-sigma:hover .la-sigma__fx-upper, .la-sigma.la-on .la-sigma__fx-upper { animation: la-sigma-upper 1.1s both; }
.la-sigma:hover .la-sigma__fx-lower, .la-sigma.la-on .la-sigma__fx-lower { animation: la-sigma-lower 1.1s both; }
@keyframes la-sigma-hide {
  0% { opacity: 1; }
  2% { opacity: 0; }
  88%, 100% { opacity: 1; }
}
@keyframes la-sigma-show {
  0% { opacity: 0; }
  2% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-sigma-top {
  0% { opacity: 1; transform: translateY(0.00px); animation-timing-function: linear; }
  2.5% { opacity: 1; transform: translateY(-0.08px); animation-timing-function: linear; }
  5% { opacity: 1; transform: translateY(-0.36px); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(-0.74px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(-0.99px); animation-timing-function: linear; }
  12.5% { opacity: 1; transform: translateY(-1.12px); animation-timing-function: linear; }
  15% { opacity: 1; transform: translateY(-1.15px); animation-timing-function: linear; }
  20% { opacity: 1; transform: translateY(-1.15px); animation-timing-function: linear; }
  21.8% { opacity: 1; transform: translateY(-1.10px); animation-timing-function: linear; }
  23.6% { opacity: 1; transform: translateY(-0.96px); animation-timing-function: linear; }
  25.4% { opacity: 1; transform: translateY(-0.69px); animation-timing-function: linear; }
  27.2% { opacity: 1; transform: translateY(-0.27px); animation-timing-function: linear; }
  29% { opacity: 1; transform: translateY(0.31px); animation-timing-function: linear; }
  30.8% { opacity: 1; transform: translateY(1.07px); animation-timing-function: linear; }
  32.6% { opacity: 1; transform: translateY(1.94px); animation-timing-function: linear; }
  34.4% { opacity: 1; transform: translateY(2.76px); animation-timing-function: linear; }
  36.2% { opacity: 1; transform: translateY(3.32px); animation-timing-function: linear; }
  38% { opacity: 1; transform: translateY(3.50px); animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(3.50px); animation-timing-function: linear; }
  56.71% { opacity: 1; transform: translateY(3.44px); animation-timing-function: linear; }
  59.43% { opacity: 1; transform: translateY(3.23px); animation-timing-function: linear; }
  62.14% { opacity: 1; transform: translateY(2.78px); animation-timing-function: linear; }
  64.86% { opacity: 1; transform: translateY(2.15px); animation-timing-function: linear; }
  67.57% { opacity: 1; transform: translateY(1.55px); animation-timing-function: linear; }
  70.29% { opacity: 1; transform: translateY(1.08px); animation-timing-function: linear; }
  73% { opacity: 1; transform: translateY(0.75px); animation-timing-function: linear; }
  75.71% { opacity: 1; transform: translateY(0.50px); animation-timing-function: linear; }
  78.43% { opacity: 1; transform: translateY(0.32px); animation-timing-function: linear; }
  81.14% { opacity: 1; transform: translateY(0.19px); animation-timing-function: linear; }
  83.86% { opacity: 1; transform: translateY(0.10px); animation-timing-function: linear; }
  86.57% { opacity: 1; transform: translateY(0.04px); animation-timing-function: linear; }
  89.29% { opacity: 1; transform: translateY(0.01px); animation-timing-function: linear; }
  92% { opacity: 1; transform: translateY(0.00px); animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-sigma-foot {
  0% { opacity: 1; transform: translateY(0.00px); animation-timing-function: linear; }
  2.5% { opacity: 1; transform: translateY(0.08px); animation-timing-function: linear; }
  5% { opacity: 1; transform: translateY(0.36px); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(0.74px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(0.99px); animation-timing-function: linear; }
  12.5% { opacity: 1; transform: translateY(1.12px); animation-timing-function: linear; }
  15% { opacity: 1; transform: translateY(1.15px); animation-timing-function: linear; }
  20% { opacity: 1; transform: translateY(1.15px); animation-timing-function: linear; }
  21.8% { opacity: 1; transform: translateY(1.10px); animation-timing-function: linear; }
  23.6% { opacity: 1; transform: translateY(0.96px); animation-timing-function: linear; }
  25.4% { opacity: 1; transform: translateY(0.69px); animation-timing-function: linear; }
  27.2% { opacity: 1; transform: translateY(0.27px); animation-timing-function: linear; }
  29% { opacity: 1; transform: translateY(-0.31px); animation-timing-function: linear; }
  30.8% { opacity: 1; transform: translateY(-1.07px); animation-timing-function: linear; }
  32.6% { opacity: 1; transform: translateY(-1.94px); animation-timing-function: linear; }
  34.4% { opacity: 1; transform: translateY(-2.76px); animation-timing-function: linear; }
  36.2% { opacity: 1; transform: translateY(-3.32px); animation-timing-function: linear; }
  38% { opacity: 1; transform: translateY(-3.50px); animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(-3.50px); animation-timing-function: linear; }
  56.71% { opacity: 1; transform: translateY(-3.44px); animation-timing-function: linear; }
  59.43% { opacity: 1; transform: translateY(-3.23px); animation-timing-function: linear; }
  62.14% { opacity: 1; transform: translateY(-2.78px); animation-timing-function: linear; }
  64.86% { opacity: 1; transform: translateY(-2.15px); animation-timing-function: linear; }
  67.57% { opacity: 1; transform: translateY(-1.55px); animation-timing-function: linear; }
  70.29% { opacity: 1; transform: translateY(-1.08px); animation-timing-function: linear; }
  73% { opacity: 1; transform: translateY(-0.75px); animation-timing-function: linear; }
  75.71% { opacity: 1; transform: translateY(-0.50px); animation-timing-function: linear; }
  78.43% { opacity: 1; transform: translateY(-0.32px); animation-timing-function: linear; }
  81.14% { opacity: 1; transform: translateY(-0.19px); animation-timing-function: linear; }
  83.86% { opacity: 1; transform: translateY(-0.10px); animation-timing-function: linear; }
  86.57% { opacity: 1; transform: translateY(-0.04px); animation-timing-function: linear; }
  89.29% { opacity: 1; transform: translateY(-0.01px); animation-timing-function: linear; }
  92% { opacity: 1; transform: translateY(0.00px); animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-sigma-upper {
  0% { opacity: 1; transform: translateY(0.00px) rotate(0.00deg); animation-timing-function: linear; }
  2.5% { opacity: 1; transform: translateY(-0.08px) rotate(0.89deg); animation-timing-function: linear; }
  5% { opacity: 1; transform: translateY(-0.36px) rotate(4.21deg); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(-0.74px) rotate(9.18deg); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(-0.99px) rotate(13.13deg); animation-timing-function: linear; }
  12.5% { opacity: 1; transform: translateY(-1.12px) rotate(15.29deg); animation-timing-function: linear; }
  15% { opacity: 1; transform: translateY(-1.15px) rotate(15.92deg); animation-timing-function: linear; }
  20% { opacity: 1; transform: translateY(-1.15px) rotate(15.92deg); animation-timing-function: linear; }
  21.8% { opacity: 1; transform: translateY(-1.10px) rotate(15.07deg); animation-timing-function: linear; }
  23.6% { opacity: 1; transform: translateY(-0.96px) rotate(12.52deg); animation-timing-function: linear; }
  25.4% { opacity: 1; transform: translateY(-0.69px) rotate(8.45deg); animation-timing-function: linear; }
  27.2% { opacity: 1; transform: translateY(-0.27px) rotate(3.08deg); animation-timing-function: linear; }
  29% { opacity: 1; transform: translateY(0.31px) rotate(-3.34deg); animation-timing-function: linear; }
  30.8% { opacity: 1; transform: translateY(1.07px) rotate(-10.52deg); animation-timing-function: linear; }
  32.6% { opacity: 1; transform: translateY(1.94px) rotate(-17.85deg); animation-timing-function: linear; }
  34.4% { opacity: 1; transform: translateY(2.76px) rotate(-24.18deg); animation-timing-function: linear; }
  36.2% { opacity: 1; transform: translateY(3.32px) rotate(-28.24deg); animation-timing-function: linear; }
  38% { opacity: 1; transform: translateY(3.50px) rotate(-29.54deg); animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(3.50px) rotate(-29.54deg); animation-timing-function: linear; }
  56.71% { opacity: 1; transform: translateY(3.44px) rotate(-29.14deg); animation-timing-function: linear; }
  59.43% { opacity: 1; transform: translateY(3.23px) rotate(-27.60deg); animation-timing-function: linear; }
  62.14% { opacity: 1; transform: translateY(2.78px) rotate(-24.34deg); animation-timing-function: linear; }
  64.86% { opacity: 1; transform: translateY(2.15px) rotate(-19.50deg); animation-timing-function: linear; }
  67.57% { opacity: 1; transform: translateY(1.55px) rotate(-14.63deg); animation-timing-function: linear; }
  70.29% { opacity: 1; transform: translateY(1.08px) rotate(-10.64deg); animation-timing-function: linear; }
  73% { opacity: 1; transform: translateY(0.75px) rotate(-7.55deg); animation-timing-function: linear; }
  75.71% { opacity: 1; transform: translateY(0.50px) rotate(-5.17deg); animation-timing-function: linear; }
  78.43% { opacity: 1; transform: translateY(0.32px) rotate(-3.37deg); animation-timing-function: linear; }
  81.14% { opacity: 1; transform: translateY(0.19px) rotate(-2.03deg); animation-timing-function: linear; }
  83.86% { opacity: 1; transform: translateY(0.10px) rotate(-1.08deg); animation-timing-function: linear; }
  86.57% { opacity: 1; transform: translateY(0.04px) rotate(-0.45deg); animation-timing-function: linear; }
  89.29% { opacity: 1; transform: translateY(0.01px) rotate(-0.11deg); animation-timing-function: linear; }
  92% { opacity: 1; transform: translateY(0.00px) rotate(0.00deg); animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-sigma-lower {
  0% { opacity: 1; transform: translateY(0.00px) rotate(-0.00deg); animation-timing-function: linear; }
  2.5% { opacity: 1; transform: translateY(0.08px) rotate(-0.89deg); animation-timing-function: linear; }
  5% { opacity: 1; transform: translateY(0.36px) rotate(-4.21deg); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(0.74px) rotate(-9.18deg); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(0.99px) rotate(-13.13deg); animation-timing-function: linear; }
  12.5% { opacity: 1; transform: translateY(1.12px) rotate(-15.29deg); animation-timing-function: linear; }
  15% { opacity: 1; transform: translateY(1.15px) rotate(-15.92deg); animation-timing-function: linear; }
  20% { opacity: 1; transform: translateY(1.15px) rotate(-15.92deg); animation-timing-function: linear; }
  21.8% { opacity: 1; transform: translateY(1.10px) rotate(-15.07deg); animation-timing-function: linear; }
  23.6% { opacity: 1; transform: translateY(0.96px) rotate(-12.52deg); animation-timing-function: linear; }
  25.4% { opacity: 1; transform: translateY(0.69px) rotate(-8.45deg); animation-timing-function: linear; }
  27.2% { opacity: 1; transform: translateY(0.27px) rotate(-3.08deg); animation-timing-function: linear; }
  29% { opacity: 1; transform: translateY(-0.31px) rotate(3.34deg); animation-timing-function: linear; }
  30.8% { opacity: 1; transform: translateY(-1.07px) rotate(10.52deg); animation-timing-function: linear; }
  32.6% { opacity: 1; transform: translateY(-1.94px) rotate(17.85deg); animation-timing-function: linear; }
  34.4% { opacity: 1; transform: translateY(-2.76px) rotate(24.18deg); animation-timing-function: linear; }
  36.2% { opacity: 1; transform: translateY(-3.32px) rotate(28.24deg); animation-timing-function: linear; }
  38% { opacity: 1; transform: translateY(-3.50px) rotate(29.54deg); animation-timing-function: linear; }
  54% { opacity: 1; transform: translateY(-3.50px) rotate(29.54deg); animation-timing-function: linear; }
  56.71% { opacity: 1; transform: translateY(-3.44px) rotate(29.14deg); animation-timing-function: linear; }
  59.43% { opacity: 1; transform: translateY(-3.23px) rotate(27.60deg); animation-timing-function: linear; }
  62.14% { opacity: 1; transform: translateY(-2.78px) rotate(24.34deg); animation-timing-function: linear; }
  64.86% { opacity: 1; transform: translateY(-2.15px) rotate(19.50deg); animation-timing-function: linear; }
  67.57% { opacity: 1; transform: translateY(-1.55px) rotate(14.63deg); animation-timing-function: linear; }
  70.29% { opacity: 1; transform: translateY(-1.08px) rotate(10.64deg); animation-timing-function: linear; }
  73% { opacity: 1; transform: translateY(-0.75px) rotate(7.55deg); animation-timing-function: linear; }
  75.71% { opacity: 1; transform: translateY(-0.50px) rotate(5.17deg); animation-timing-function: linear; }
  78.43% { opacity: 1; transform: translateY(-0.32px) rotate(3.37deg); animation-timing-function: linear; }
  81.14% { opacity: 1; transform: translateY(-0.19px) rotate(2.03deg); animation-timing-function: linear; }
  83.86% { opacity: 1; transform: translateY(-0.10px) rotate(1.08deg); animation-timing-function: linear; }
  86.57% { opacity: 1; transform: translateY(-0.04px) rotate(0.45deg); animation-timing-function: linear; }
  89.29% { opacity: 1; transform: translateY(-0.01px) rotate(0.11deg); animation-timing-function: linear; }
  92% { opacity: 1; transform: translateY(0.00px) rotate(-0.00deg); animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sigma .la-sigma__sigma, .la-sigma .la-sigma__fx-jack, .la-sigma .la-sigma__fx-top, .la-sigma .la-sigma__fx-foot, .la-sigma .la-sigma__fx-upper, .la-sigma .la-sigma__fx-lower { animation: none !important; } }
`

export function SigmaIcon({ size = 24, animate, className, ...props }: SigmaIconProps) {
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
      className={`la-sigma${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-sigma__sigma" d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" />
      <g className="la-sigma__fx-jack">
        <path className="la-sigma__fx-top" d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8" />
        <path className="la-sigma__fx-foot" d="M18 17v2a1 1 0 0 1-1 1H6.5a.5.5 0 0 1-.4-.8" />
        <path className="la-sigma__fx-upper" d="M6.1 4.8 11.3 12" />
        <path className="la-sigma__fx-lower" d="M6.1 19.2 11.3 12" />
      </g>
    </svg>
  )
}

export default SigmaIcon
