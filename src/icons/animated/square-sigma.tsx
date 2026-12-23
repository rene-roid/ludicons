import type { SVGProps } from 'react'

export interface SquareSigmaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sum takes in more terms: the sigma squeezes a little, then its top and bottom bars are pulled apart until it stands
// the full height of the box, holds, and claps shut on the total, the box taking the snap with a 1px dip.
// The parts are stand-ins for the one-path letter, moved as a linkage (computed), so the joints never come apart.
const css = `
.la-square-sigma .la-square-sigma__fx-bar, .la-square-sigma .la-square-sigma__fx-foot, .la-square-sigma .la-square-sigma__fx-upper, .la-square-sigma .la-square-sigma__fx-lower, .la-square-sigma .la-square-sigma__fx-waist { opacity: 0; }
.la-square-sigma .la-square-sigma__fx-upper { transform-box: view-box; transform-origin: 9.083px 8.777px; }
.la-square-sigma .la-square-sigma__fx-lower { transform-box: view-box; transform-origin: 9.083px 15.224px; }
.la-square-sigma:hover .la-square-sigma__button, .la-square-sigma.la-on .la-square-sigma__button { animation: la-square-sigma-dip 1s both; }
.la-square-sigma:hover .la-square-sigma__sigma, .la-square-sigma.la-on .la-square-sigma__sigma { animation: la-square-sigma-hide 1s steps(1, end) both; }
.la-square-sigma:hover .la-square-sigma__fx-bar, .la-square-sigma.la-on .la-square-sigma__fx-bar { animation: la-square-sigma-bar 1s both; }
.la-square-sigma:hover .la-square-sigma__fx-foot, .la-square-sigma.la-on .la-square-sigma__fx-foot { animation: la-square-sigma-foot 1s both; }
.la-square-sigma:hover .la-square-sigma__fx-upper, .la-square-sigma.la-on .la-square-sigma__fx-upper { animation: la-square-sigma-upper 1s both; }
.la-square-sigma:hover .la-square-sigma__fx-lower, .la-square-sigma.la-on .la-square-sigma__fx-lower { animation: la-square-sigma-lower 1s both; }
.la-square-sigma:hover .la-square-sigma__fx-waist, .la-square-sigma.la-on .la-square-sigma__fx-waist { animation: la-square-sigma-waist 1s both; }
@keyframes la-square-sigma-dip {
  0%, 60.9% { transform: none; animation-timing-function: steps(1, end); }
  61%, 68% { transform: translateY(1px); animation-timing-function: ease-out; }
  82%, 100% { transform: none; }
}
@keyframes la-square-sigma-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-square-sigma-bar {
  0% { opacity: 1; transform: translateY(-0.00px); animation-timing-function: linear; }
  1.5% { opacity: 1; transform: translateY(0.04px); animation-timing-function: linear; }
  3% { opacity: 1; transform: translateY(0.17px); animation-timing-function: linear; }
  4.5% { opacity: 1; transform: translateY(0.33px); animation-timing-function: linear; }
  6% { opacity: 1; transform: translateY(0.48px); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(0.59px); animation-timing-function: linear; }
  9% { opacity: 1; transform: translateY(0.65px); animation-timing-function: linear; }
  10.5% { opacity: 1; transform: translateY(0.69px); animation-timing-function: linear; }
  12% { opacity: 1; transform: translateY(0.70px); animation-timing-function: linear; }
  14.75% { opacity: 1; transform: translateY(0.62px); animation-timing-function: linear; }
  17.5% { opacity: 1; transform: translateY(0.27px); animation-timing-function: linear; }
  20.25% { opacity: 1; transform: translateY(-0.64px); animation-timing-function: linear; }
  23% { opacity: 1; transform: translateY(-1.47px); animation-timing-function: linear; }
  25.75% { opacity: 1; transform: translateY(-1.87px); animation-timing-function: linear; }
  28.5% { opacity: 1; transform: translateY(-2.08px); animation-timing-function: linear; }
  31.25% { opacity: 1; transform: translateY(-2.17px); animation-timing-function: linear; }
  34% { opacity: 1; transform: translateY(-2.20px); animation-timing-function: linear; }
  50% { opacity: 1; transform: translateY(-2.20px); animation-timing-function: linear; }
  51.5% { opacity: 1; transform: translateY(-2.18px); animation-timing-function: linear; }
  53% { opacity: 1; transform: translateY(-2.12px); animation-timing-function: linear; }
  54.5% { opacity: 1; transform: translateY(-2.02px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translateY(-1.86px); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translateY(-1.65px); animation-timing-function: linear; }
  59% { opacity: 1; transform: translateY(-1.37px); animation-timing-function: linear; }
  60.5% { opacity: 1; transform: translateY(-0.96px); animation-timing-function: linear; }
  62% { opacity: 1; transform: translateY(0.00px); animation-timing-function: linear; }
  99.9% { opacity: 1; transform: translateY(0.00px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-square-sigma-foot {
  0% { opacity: 1; transform: translateY(0.00px); animation-timing-function: linear; }
  1.5% { opacity: 1; transform: translateY(-0.04px); animation-timing-function: linear; }
  3% { opacity: 1; transform: translateY(-0.17px); animation-timing-function: linear; }
  4.5% { opacity: 1; transform: translateY(-0.33px); animation-timing-function: linear; }
  6% { opacity: 1; transform: translateY(-0.48px); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(-0.59px); animation-timing-function: linear; }
  9% { opacity: 1; transform: translateY(-0.65px); animation-timing-function: linear; }
  10.5% { opacity: 1; transform: translateY(-0.69px); animation-timing-function: linear; }
  12% { opacity: 1; transform: translateY(-0.70px); animation-timing-function: linear; }
  14.75% { opacity: 1; transform: translateY(-0.62px); animation-timing-function: linear; }
  17.5% { opacity: 1; transform: translateY(-0.27px); animation-timing-function: linear; }
  20.25% { opacity: 1; transform: translateY(0.64px); animation-timing-function: linear; }
  23% { opacity: 1; transform: translateY(1.47px); animation-timing-function: linear; }
  25.75% { opacity: 1; transform: translateY(1.87px); animation-timing-function: linear; }
  28.5% { opacity: 1; transform: translateY(2.08px); animation-timing-function: linear; }
  31.25% { opacity: 1; transform: translateY(2.17px); animation-timing-function: linear; }
  34% { opacity: 1; transform: translateY(2.20px); animation-timing-function: linear; }
  50% { opacity: 1; transform: translateY(2.20px); animation-timing-function: linear; }
  51.5% { opacity: 1; transform: translateY(2.18px); animation-timing-function: linear; }
  53% { opacity: 1; transform: translateY(2.12px); animation-timing-function: linear; }
  54.5% { opacity: 1; transform: translateY(2.02px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translateY(1.86px); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translateY(1.65px); animation-timing-function: linear; }
  59% { opacity: 1; transform: translateY(1.37px); animation-timing-function: linear; }
  60.5% { opacity: 1; transform: translateY(0.96px); animation-timing-function: linear; }
  62% { opacity: 1; transform: translateY(0.00px); animation-timing-function: linear; }
  99.9% { opacity: 1; transform: translateY(0.00px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-square-sigma-upper {
  0% { opacity: 1; transform: translateY(-0.00px) rotate(-32.04deg) scaleY(1.0000) rotate(32.04deg); animation-timing-function: linear; }
  1.5% { opacity: 1; transform: translateY(0.04px) rotate(-32.86deg) scaleY(0.9956) rotate(32.04deg); animation-timing-function: linear; }
  3% { opacity: 1; transform: translateY(0.17px) rotate(-35.31deg) scaleY(0.9841) rotate(32.04deg); animation-timing-function: linear; }
  4.5% { opacity: 1; transform: translateY(0.33px) rotate(-38.56deg) scaleY(0.9718) rotate(32.04deg); animation-timing-function: linear; }
  6% { opacity: 1; transform: translateY(0.48px) rotate(-41.51deg) scaleY(0.9636) rotate(32.04deg); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(0.59px) rotate(-43.68deg) scaleY(0.9592) rotate(32.04deg); animation-timing-function: linear; }
  9% { opacity: 1; transform: translateY(0.65px) rotate(-45.07deg) scaleY(0.9572) rotate(32.04deg); animation-timing-function: linear; }
  10.5% { opacity: 1; transform: translateY(0.69px) rotate(-45.82deg) scaleY(0.9563) rotate(32.04deg); animation-timing-function: linear; }
  12% { opacity: 1; transform: translateY(0.70px) rotate(-46.05deg) scaleY(0.9561) rotate(32.04deg); animation-timing-function: linear; }
  14.75% { opacity: 1; transform: translateY(0.62px) rotate(-45.45deg) scaleY(0.9747) rotate(32.04deg); animation-timing-function: linear; }
  17.5% { opacity: 1; transform: translateY(0.27px) rotate(-42.96deg) scaleY(1.0615) rotate(32.04deg); animation-timing-function: linear; }
  20.25% { opacity: 1; transform: translateY(-0.64px) rotate(-38.12deg) scaleY(1.2929) rotate(32.04deg); animation-timing-function: linear; }
  23% { opacity: 1; transform: translateY(-1.47px) rotate(-35.05deg) scaleY(1.5062) rotate(32.04deg); animation-timing-function: linear; }
  25.75% { opacity: 1; transform: translateY(-1.87px) rotate(-33.83deg) scaleY(1.6134) rotate(32.04deg); animation-timing-function: linear; }
  28.5% { opacity: 1; transform: translateY(-2.08px) rotate(-33.28deg) scaleY(1.6676) rotate(32.04deg); animation-timing-function: linear; }
  31.25% { opacity: 1; transform: translateY(-2.17px) rotate(-33.03deg) scaleY(1.6930) rotate(32.04deg); animation-timing-function: linear; }
  34% { opacity: 1; transform: translateY(-2.20px) rotate(-32.96deg) scaleY(1.7000) rotate(32.04deg); animation-timing-function: linear; }
  50% { opacity: 1; transform: translateY(-2.20px) rotate(-32.96deg) scaleY(1.7000) rotate(32.04deg); animation-timing-function: linear; }
  51.5% { opacity: 1; transform: translateY(-2.18px) rotate(-32.96deg) scaleY(1.6938) rotate(32.04deg); animation-timing-function: linear; }
  53% { opacity: 1; transform: translateY(-2.12px) rotate(-32.94deg) scaleY(1.6748) rotate(32.04deg); animation-timing-function: linear; }
  54.5% { opacity: 1; transform: translateY(-2.02px) rotate(-32.92deg) scaleY(1.6417) rotate(32.04deg); animation-timing-function: linear; }
  56% { opacity: 1; transform: translateY(-1.86px) rotate(-32.88deg) scaleY(1.5930) rotate(32.04deg); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translateY(-1.65px) rotate(-32.81deg) scaleY(1.5257) rotate(32.04deg); animation-timing-function: linear; }
  59% { opacity: 1; transform: translateY(-1.37px) rotate(-32.72deg) scaleY(1.4343) rotate(32.04deg); animation-timing-function: linear; }
  60.5% { opacity: 1; transform: translateY(-0.96px) rotate(-32.56deg) scaleY(1.3047) rotate(32.04deg); animation-timing-function: linear; }
  62% { opacity: 1; transform: translateY(0.00px) rotate(-32.04deg) scaleY(1.0000) rotate(32.04deg); animation-timing-function: linear; }
  99.9% { opacity: 1; transform: translateY(0.00px) rotate(-32.04deg) scaleY(1.0000) rotate(32.04deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-square-sigma-lower {
  0% { opacity: 1; transform: translateY(0.00px) rotate(32.04deg) scaleY(1.0000) rotate(-32.04deg); animation-timing-function: linear; }
  1.5% { opacity: 1; transform: translateY(-0.04px) rotate(32.86deg) scaleY(0.9956) rotate(-32.04deg); animation-timing-function: linear; }
  3% { opacity: 1; transform: translateY(-0.17px) rotate(35.31deg) scaleY(0.9841) rotate(-32.04deg); animation-timing-function: linear; }
  4.5% { opacity: 1; transform: translateY(-0.33px) rotate(38.56deg) scaleY(0.9718) rotate(-32.04deg); animation-timing-function: linear; }
  6% { opacity: 1; transform: translateY(-0.48px) rotate(41.51deg) scaleY(0.9636) rotate(-32.04deg); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateY(-0.59px) rotate(43.68deg) scaleY(0.9592) rotate(-32.04deg); animation-timing-function: linear; }
  9% { opacity: 1; transform: translateY(-0.65px) rotate(45.07deg) scaleY(0.9572) rotate(-32.04deg); animation-timing-function: linear; }
  10.5% { opacity: 1; transform: translateY(-0.69px) rotate(45.82deg) scaleY(0.9563) rotate(-32.04deg); animation-timing-function: linear; }
  12% { opacity: 1; transform: translateY(-0.70px) rotate(46.05deg) scaleY(0.9561) rotate(-32.04deg); animation-timing-function: linear; }
  14.75% { opacity: 1; transform: translateY(-0.62px) rotate(45.45deg) scaleY(0.9747) rotate(-32.04deg); animation-timing-function: linear; }
  17.5% { opacity: 1; transform: translateY(-0.27px) rotate(42.96deg) scaleY(1.0615) rotate(-32.04deg); animation-timing-function: linear; }
  20.25% { opacity: 1; transform: translateY(0.64px) rotate(38.12deg) scaleY(1.2929) rotate(-32.04deg); animation-timing-function: linear; }
  23% { opacity: 1; transform: translateY(1.47px) rotate(35.05deg) scaleY(1.5062) rotate(-32.04deg); animation-timing-function: linear; }
  25.75% { opacity: 1; transform: translateY(1.87px) rotate(33.83deg) scaleY(1.6134) rotate(-32.04deg); animation-timing-function: linear; }
  28.5% { opacity: 1; transform: translateY(2.08px) rotate(33.28deg) scaleY(1.6676) rotate(-32.04deg); animation-timing-function: linear; }
  31.25% { opacity: 1; transform: translateY(2.17px) rotate(33.03deg) scaleY(1.6930) rotate(-32.04deg); animation-timing-function: linear; }
  34% { opacity: 1; transform: translateY(2.20px) rotate(32.96deg) scaleY(1.7000) rotate(-32.04deg); animation-timing-function: linear; }
  50% { opacity: 1; transform: translateY(2.20px) rotate(32.96deg) scaleY(1.7000) rotate(-32.04deg); animation-timing-function: linear; }
  51.5% { opacity: 1; transform: translateY(2.18px) rotate(32.96deg) scaleY(1.6938) rotate(-32.04deg); animation-timing-function: linear; }
  53% { opacity: 1; transform: translateY(2.12px) rotate(32.94deg) scaleY(1.6748) rotate(-32.04deg); animation-timing-function: linear; }
  54.5% { opacity: 1; transform: translateY(2.02px) rotate(32.92deg) scaleY(1.6417) rotate(-32.04deg); animation-timing-function: linear; }
  56% { opacity: 1; transform: translateY(1.86px) rotate(32.88deg) scaleY(1.5930) rotate(-32.04deg); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translateY(1.65px) rotate(32.81deg) scaleY(1.5257) rotate(-32.04deg); animation-timing-function: linear; }
  59% { opacity: 1; transform: translateY(1.37px) rotate(32.72deg) scaleY(1.4343) rotate(-32.04deg); animation-timing-function: linear; }
  60.5% { opacity: 1; transform: translateY(0.96px) rotate(32.56deg) scaleY(1.3047) rotate(-32.04deg); animation-timing-function: linear; }
  62% { opacity: 1; transform: translateY(0.00px) rotate(32.04deg) scaleY(1.0000) rotate(-32.04deg); animation-timing-function: linear; }
  99.9% { opacity: 1; transform: translateY(0.00px) rotate(32.04deg) scaleY(1.0000) rotate(-32.04deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-square-sigma-waist {
  0% { opacity: 1; transform: translateX(0.00px); animation-timing-function: linear; }
  1.5% { opacity: 1; transform: translateX(0.04px); animation-timing-function: linear; }
  3% { opacity: 1; transform: translateX(0.15px); animation-timing-function: linear; }
  4.5% { opacity: 1; transform: translateX(0.29px); animation-timing-function: linear; }
  6% { opacity: 1; transform: translateX(0.41px); animation-timing-function: linear; }
  7.5% { opacity: 1; transform: translateX(0.50px); animation-timing-function: linear; }
  9% { opacity: 1; transform: translateX(0.56px); animation-timing-function: linear; }
  10.5% { opacity: 1; transform: translateX(0.59px); animation-timing-function: linear; }
  12% { opacity: 1; transform: translateX(0.60px); animation-timing-function: linear; }
  14.75% { opacity: 1; transform: translateX(0.62px); animation-timing-function: linear; }
  17.5% { opacity: 1; transform: translateX(0.73px); animation-timing-function: linear; }
  20.25% { opacity: 1; transform: translateX(1.02px); animation-timing-function: linear; }
  23% { opacity: 1; transform: translateX(1.27px); animation-timing-function: linear; }
  25.75% { opacity: 1; transform: translateX(1.40px); animation-timing-function: linear; }
  28.5% { opacity: 1; transform: translateX(1.46px); animation-timing-function: linear; }
  31.25% { opacity: 1; transform: translateX(1.49px); animation-timing-function: linear; }
  34% { opacity: 1; transform: translateX(1.50px); animation-timing-function: linear; }
  50% { opacity: 1; transform: translateX(1.50px); animation-timing-function: linear; }
  51.5% { opacity: 1; transform: translateX(1.49px); animation-timing-function: linear; }
  53% { opacity: 1; transform: translateX(1.45px); animation-timing-function: linear; }
  54.5% { opacity: 1; transform: translateX(1.38px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translateX(1.27px); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translateX(1.13px); animation-timing-function: linear; }
  59% { opacity: 1; transform: translateX(0.93px); animation-timing-function: linear; }
  60.5% { opacity: 1; transform: translateX(0.65px); animation-timing-function: linear; }
  62% { opacity: 1; transform: translateX(0.00px); animation-timing-function: linear; }
  99.9% { opacity: 1; transform: translateX(0.00px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-sigma .la-square-sigma__button, .la-square-sigma .la-square-sigma__sigma, .la-square-sigma .la-square-sigma__fx-bar, .la-square-sigma .la-square-sigma__fx-foot, .la-square-sigma .la-square-sigma__fx-upper, .la-square-sigma .la-square-sigma__fx-lower, .la-square-sigma .la-square-sigma__fx-waist { animation: none !important; } }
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
        <path className="la-square-sigma__fx-upper" strokeLinecap="butt" d="M9.083 8.777 11.1 12" />
        <path className="la-square-sigma__fx-lower" strokeLinecap="butt" d="M9.083 15.224 11.1 12" />
        <path className="la-square-sigma__fx-waist" d="M11.1 12h.01" />
      </g>
    </svg>
  )
}

export default SquareSigmaIcon
