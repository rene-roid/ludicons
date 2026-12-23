import type { SVGProps } from 'react'

export interface SquareSigmaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added up: the sigma's top bar is pressed down like the lever of an adding machine, its waist folding out to the right,
// until the column is squeezed together, the box taking the press with a 1px dip; it holds a beat and unfolds.
// The parts are stand-ins for the one-path letter, moved as a linkage (computed), so the joints never come apart.
const css = `
.la-square-sigma .la-square-sigma__fx-bar, .la-square-sigma .la-square-sigma__fx-foot, .la-square-sigma .la-square-sigma__fx-upper, .la-square-sigma .la-square-sigma__fx-lower { opacity: 0; }
.la-square-sigma .la-square-sigma__fx-upper { transform-box: view-box; transform-origin: 9.083px 8.777px; }
.la-square-sigma .la-square-sigma__fx-lower { transform-box: view-box; transform-origin: 9.083px 15.224px; }
.la-square-sigma:hover .la-square-sigma__button, .la-square-sigma.la-on .la-square-sigma__button { animation: la-square-sigma-dip 1s both; }
.la-square-sigma:hover .la-square-sigma__sigma, .la-square-sigma.la-on .la-square-sigma__sigma { animation: la-square-sigma-hide 1s steps(1, end) both; }
.la-square-sigma:hover .la-square-sigma__fx-foot, .la-square-sigma.la-on .la-square-sigma__fx-foot { animation: la-square-sigma-show 1s steps(1, end) both; }
.la-square-sigma:hover .la-square-sigma__fx-bar, .la-square-sigma.la-on .la-square-sigma__fx-bar { animation: la-square-sigma-bar 1s both; }
.la-square-sigma:hover .la-square-sigma__fx-upper, .la-square-sigma.la-on .la-square-sigma__fx-upper { animation: la-square-sigma-upper 1s both; }
.la-square-sigma:hover .la-square-sigma__fx-lower, .la-square-sigma.la-on .la-square-sigma__fx-lower { animation: la-square-sigma-lower 1s both; }
@keyframes la-square-sigma-dip {
  0%, 26.9% { transform: none; animation-timing-function: steps(1, end); }
  27%, 40% { transform: translateY(1px); animation-timing-function: ease-out; }
  56%, 100% { transform: none; }
}
@keyframes la-square-sigma-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-square-sigma-show {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-square-sigma-bar {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  2% { opacity: 1; transform: translateY(-0.09px); animation-timing-function: linear; }
  4% { opacity: 1; transform: translateY(-0.17px); animation-timing-function: linear; }
  6% { opacity: 1; transform: translateY(-0.25px); animation-timing-function: linear; }
  8% { opacity: 1; transform: translateY(-0.30px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(-0.34px); animation-timing-function: linear; }
  12% { opacity: 1; transform: translateY(-0.35px); animation-timing-function: linear; }
  14.5% { opacity: 1; transform: translateY(-0.31px); animation-timing-function: linear; }
  17% { opacity: 1; transform: translateY(-0.16px); animation-timing-function: linear; }
  19.5% { opacity: 1; transform: translateY(0.15px); animation-timing-function: linear; }
  22% { opacity: 1; transform: translateY(0.65px); animation-timing-function: linear; }
  24.5% { opacity: 1; transform: translateY(1.36px); animation-timing-function: linear; }
  27% { opacity: 1; transform: translateY(2.30px); animation-timing-function: linear; }
  43% { opacity: 1; transform: translateY(2.30px); animation-timing-function: linear; }
  47.3% { opacity: 1; transform: translateY(2.29px); animation-timing-function: linear; }
  51.6% { opacity: 1; transform: translateY(2.23px); animation-timing-function: linear; }
  55.9% { opacity: 1; transform: translateY(2.05px); animation-timing-function: linear; }
  60.2% { opacity: 1; transform: translateY(1.71px); animation-timing-function: linear; }
  64.5% { opacity: 1; transform: translateY(1.15px); animation-timing-function: linear; }
  68.8% { opacity: 1; transform: translateY(0.59px); animation-timing-function: linear; }
  73.1% { opacity: 1; transform: translateY(0.25px); animation-timing-function: linear; }
  77.4% { opacity: 1; transform: translateY(0.07px); animation-timing-function: linear; }
  81.7% { opacity: 1; transform: translateY(0.01px); animation-timing-function: linear; }
  86% { opacity: 1; transform: none; animation-timing-function: linear; }
  99.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-square-sigma-upper {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  2% { opacity: 1; transform: translateY(-0.09px) rotate(1.31deg); animation-timing-function: linear; }
  4% { opacity: 1; transform: translateY(-0.17px) rotate(2.58deg); animation-timing-function: linear; }
  6% { opacity: 1; transform: translateY(-0.25px) rotate(3.70deg); animation-timing-function: linear; }
  8% { opacity: 1; transform: translateY(-0.30px) rotate(4.60deg); animation-timing-function: linear; }
  10% { opacity: 1; transform: translateY(-0.34px) rotate(5.17deg); animation-timing-function: linear; }
  12% { opacity: 1; transform: translateY(-0.35px) rotate(5.37deg); animation-timing-function: linear; }
  14.5% { opacity: 1; transform: translateY(-0.31px) rotate(4.78deg); animation-timing-function: linear; }
  17% { opacity: 1; transform: translateY(-0.16px) rotate(2.35deg); animation-timing-function: linear; }
  19.5% { opacity: 1; transform: translateY(0.15px) rotate(-2.10deg); animation-timing-function: linear; }
  22% { opacity: 1; transform: translateY(0.65px) rotate(-8.31deg); animation-timing-function: linear; }
  24.5% { opacity: 1; transform: translateY(1.36px) rotate(-15.98deg); animation-timing-function: linear; }
  27% { opacity: 1; transform: translateY(2.30px) rotate(-24.90deg); animation-timing-function: linear; }
  43% { opacity: 1; transform: translateY(2.30px) rotate(-24.90deg); animation-timing-function: linear; }
  47.3% { opacity: 1; transform: translateY(2.29px) rotate(-24.82deg); animation-timing-function: linear; }
  51.6% { opacity: 1; transform: translateY(2.23px) rotate(-24.23deg); animation-timing-function: linear; }
  55.9% { opacity: 1; transform: translateY(2.05px) rotate(-22.64deg); animation-timing-function: linear; }
  60.2% { opacity: 1; transform: translateY(1.71px) rotate(-19.43deg); animation-timing-function: linear; }
  64.5% { opacity: 1; transform: translateY(1.15px) rotate(-13.80deg); animation-timing-function: linear; }
  68.8% { opacity: 1; transform: translateY(0.59px) rotate(-7.57deg); animation-timing-function: linear; }
  73.1% { opacity: 1; transform: translateY(0.25px) rotate(-3.37deg); animation-timing-function: linear; }
  77.4% { opacity: 1; transform: translateY(0.07px) rotate(-1.03deg); animation-timing-function: linear; }
  81.7% { opacity: 1; transform: translateY(0.01px) rotate(-0.13deg); animation-timing-function: linear; }
  86% { opacity: 1; transform: none; animation-timing-function: linear; }
  99.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-square-sigma-lower {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  2% { opacity: 1; transform: rotate(-1.31deg); animation-timing-function: linear; }
  4% { opacity: 1; transform: rotate(-2.58deg); animation-timing-function: linear; }
  6% { opacity: 1; transform: rotate(-3.70deg); animation-timing-function: linear; }
  8% { opacity: 1; transform: rotate(-4.60deg); animation-timing-function: linear; }
  10% { opacity: 1; transform: rotate(-5.17deg); animation-timing-function: linear; }
  12% { opacity: 1; transform: rotate(-5.37deg); animation-timing-function: linear; }
  14.5% { opacity: 1; transform: rotate(-4.78deg); animation-timing-function: linear; }
  17% { opacity: 1; transform: rotate(-2.35deg); animation-timing-function: linear; }
  19.5% { opacity: 1; transform: rotate(2.10deg); animation-timing-function: linear; }
  22% { opacity: 1; transform: rotate(8.31deg); animation-timing-function: linear; }
  24.5% { opacity: 1; transform: rotate(15.98deg); animation-timing-function: linear; }
  27% { opacity: 1; transform: rotate(24.90deg); animation-timing-function: linear; }
  43% { opacity: 1; transform: rotate(24.90deg); animation-timing-function: linear; }
  47.3% { opacity: 1; transform: rotate(24.82deg); animation-timing-function: linear; }
  51.6% { opacity: 1; transform: rotate(24.23deg); animation-timing-function: linear; }
  55.9% { opacity: 1; transform: rotate(22.64deg); animation-timing-function: linear; }
  60.2% { opacity: 1; transform: rotate(19.43deg); animation-timing-function: linear; }
  64.5% { opacity: 1; transform: rotate(13.80deg); animation-timing-function: linear; }
  68.8% { opacity: 1; transform: rotate(7.57deg); animation-timing-function: linear; }
  73.1% { opacity: 1; transform: rotate(3.37deg); animation-timing-function: linear; }
  77.4% { opacity: 1; transform: rotate(1.03deg); animation-timing-function: linear; }
  81.7% { opacity: 1; transform: rotate(0.13deg); animation-timing-function: linear; }
  86% { opacity: 1; transform: none; animation-timing-function: linear; }
  99.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-sigma .la-square-sigma__button, .la-square-sigma .la-square-sigma__sigma, .la-square-sigma .la-square-sigma__fx-foot, .la-square-sigma .la-square-sigma__fx-bar, .la-square-sigma .la-square-sigma__fx-upper, .la-square-sigma .la-square-sigma__fx-lower { animation: none !important; } }
`

export function SquareSigmaIcon({ size = 24, animate, className, ...props }: SquareSigmaIconProps) {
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
      className={`la-square-sigma${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-sigma__button">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-sigma__sigma" d="M15 9a1 1 0 0 0-.999-1H9.499a.5.5 0 0 0-.416.777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5.5 0 0 0 .416.776h4.602a.9.9 0 0 0 .9-.9" />
        <path className="la-square-sigma__fx-bar" d="M15 9a1 1 0 0 0-.999-1H9.499a.5.5 0 0 0-.416.777" />
        <path className="la-square-sigma__fx-foot" d="M9.083 15.224a.5.5 0 0 0 .416.776h4.602a.9.9 0 0 0 .9-.9" />
        <path className="la-square-sigma__fx-upper" d="M9.083 8.777 11.1 12" />
        <path className="la-square-sigma__fx-lower" d="M9.083 15.224 11.1 12" />
      </g>
    </svg>
  )
}

export default SquareSigmaIcon
