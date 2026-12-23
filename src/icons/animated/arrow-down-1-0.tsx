import type { SVGProps } from 'react'

export interface ArrowDown10IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sorted by the reel: the arrow is a lever. Its head is hauled back along the shaft and let go downward, and that
// spins the numbers round like a counter wheel: 3, 2 and the rest roll past over the edge of the drum until it brakes
// with 1 above 0, in order again. (Rows sit on a drum of radius 10, 60 degrees apart, sampled from one easing.)
const css = `
.la-arrow-down-1-0 .la-arrow-down-1-0__top, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-1, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-2, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-3, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-4 { transform-box: view-box; transform-origin: 12px 7px; }
.la-arrow-down-1-0 .la-arrow-down-1-0__bottom { transform-box: view-box; transform-origin: 12px 17px; }
.la-arrow-down-1-0 .la-arrow-down-1-0__fx-1, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-2, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-3, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-4 { opacity: 0; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__head, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__head { animation: la-arrow-down-1-0-head 1.15s both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__shaft, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__shaft { animation: la-arrow-down-1-0-shaft 1.15s both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__top, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__top { animation: la-arrow-down-1-0-top 1.15s linear both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__bottom, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__bottom { animation: la-arrow-down-1-0-bottom 1.15s linear both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__fx-1, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__fx-1 { animation: la-arrow-down-1-0-fx-1 1.15s linear both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__fx-2, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__fx-2 { animation: la-arrow-down-1-0-fx-2 1.15s linear both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__fx-3, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__fx-3 { animation: la-arrow-down-1-0-fx-3 1.15s linear both; }
.la-arrow-down-1-0:hover .la-arrow-down-1-0__fx-4, .la-arrow-down-1-0.la-on .la-arrow-down-1-0__fx-4 { animation: la-arrow-down-1-0-fx-4 1.15s linear both; }
@keyframes la-arrow-down-1-0-top {
  0% { opacity: 1; transform: none; }
  5% { opacity: 1; transform: translateY(-0.28px) scaleY(0.98); }
  10% { opacity: 1; transform: translateY(-1.03px) scaleY(0.92); }
  15% { opacity: 1; transform: translateY(-1.46px) scaleY(0.88); }
  20% { opacity: 1; transform: translateY(-1.56px) scaleY(0.87); }
  26% { opacity: 1; transform: translateY(-1.56px) scaleY(0.87); }
  28.4% { opacity: 1; transform: translateY(-0.21px) scaleY(0.99); }
  30.8% { opacity: 1; transform: translateY(1.75px) scaleY(1); }
  33.2% { opacity: 1; transform: translateY(4.42px) scaleY(1); }
  35.6% { opacity: 1; transform: translateY(7.69px) scaleY(1); }
  38% { opacity: 1; transform: translateY(11.04px) scaleY(0.92); }
  40.4% { opacity: 1; transform: translateY(13.66px) scaleY(0.58); animation-timing-function: steps(1, end); }
  42.8% { opacity: 0; animation-timing-function: steps(1, end); }
  86.1% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-arrow-down-1-0-bottom {
  0% { opacity: 1; transform: none; }
  5% { opacity: 1; transform: translateY(-0.29px) scaleY(1); }
  10% { opacity: 1; transform: translateY(-1.1px) scaleY(1); }
  15% { opacity: 1; transform: translateY(-1.62px) scaleY(1); }
  20% { opacity: 1; transform: translateY(-1.74px) scaleY(1); }
  26% { opacity: 1; transform: translateY(-1.74px) scaleY(1); }
  28.4% { opacity: 1; transform: translateY(-0.21px) scaleY(1); }
  30.8% { opacity: 1; transform: translateY(1.57px) scaleY(0.87); }
  33.2% { opacity: 1; transform: translateY(3.36px) scaleY(0.63); animation-timing-function: steps(1, end); }
  35.6% { opacity: 0; animation-timing-function: steps(1, end); }
  86.1% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-arrow-down-1-0-fx-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  57.2% { opacity: 1; transform: translateY(-4.4px) scaleY(0.39); }
  59.6% { opacity: 1; transform: translateY(-3.84px) scaleY(0.54); }
  62% { opacity: 1; transform: translateY(-3.23px) scaleY(0.66); }
  64.4% { opacity: 1; transform: translateY(-2.62px) scaleY(0.75); }
  66.8% { opacity: 1; transform: translateY(-2.06px) scaleY(0.82); }
  69.2% { opacity: 1; transform: translateY(-1.56px) scaleY(0.87); }
  71.6% { opacity: 1; transform: translateY(-1.13px) scaleY(0.91); }
  74% { opacity: 1; transform: translateY(-0.77px) scaleY(0.94); }
  76.4% { opacity: 1; transform: translateY(-0.48px) scaleY(0.97); }
  78.8% { opacity: 1; transform: translateY(-0.26px) scaleY(0.98); }
  81.2% { opacity: 1; transform: translateY(-0.11px) scaleY(0.99); }
  83.6% { opacity: 1; transform: translateY(-0.03px) scaleY(1); }
  86% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  86.1% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-arrow-down-1-0-fx-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  47.6% { opacity: 1; transform: translateY(-3.6px) scaleY(0.59); }
  50% { opacity: 1; transform: translateY(-1.93px) scaleY(0.83); }
  52.4% { opacity: 1; transform: translateY(-0.11px) scaleY(0.99); }
  54.8% { opacity: 1; transform: translateY(1.65px) scaleY(1); }
  57.2% { opacity: 1; transform: translateY(3.24px) scaleY(1); }
  59.6% { opacity: 1; transform: translateY(4.63px) scaleY(1); }
  62% { opacity: 1; transform: translateY(5.81px) scaleY(1); }
  64.4% { opacity: 1; transform: translateY(6.79px) scaleY(1); }
  66.8% { opacity: 1; transform: translateY(7.6px) scaleY(1); }
  69.2% { opacity: 1; transform: translateY(8.26px) scaleY(1); }
  71.6% { opacity: 1; transform: translateY(8.78px) scaleY(1); }
  74% { opacity: 1; transform: translateY(9.19px) scaleY(1); }
  76.4% { opacity: 1; transform: translateY(9.5px) scaleY(1); }
  78.8% { opacity: 1; transform: translateY(9.73px) scaleY(1); }
  81.2% { opacity: 1; transform: translateY(9.89px) scaleY(1); }
  83.6% { opacity: 1; transform: translateY(9.97px) scaleY(1); }
  86% { opacity: 1; transform: translateY(10px) scaleY(1); animation-timing-function: steps(1, end); }
  86.1% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-arrow-down-1-0-fx-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40.4% { opacity: 1; transform: translateY(-3.66px) scaleY(0.58); }
  42.8% { opacity: 1; transform: translateY(-1.11px) scaleY(0.91); }
  45.2% { opacity: 1; transform: translateY(2.03px) scaleY(1); }
  47.6% { opacity: 1; transform: translateY(5.12px) scaleY(1); }
  50% { opacity: 1; transform: translateY(7.77px) scaleY(1); }
  52.4% { opacity: 1; transform: translateY(9.89px) scaleY(1); }
  54.8% { opacity: 1; transform: translateY(11.48px) scaleY(0.88); }
  57.2% { opacity: 1; transform: translateY(12.65px) scaleY(0.74); }
  59.6% { opacity: 1; transform: translateY(13.47px) scaleY(0.61); }
  62% { opacity: 1; transform: translateY(14.04px) scaleY(0.49); }
  64.4% { opacity: 1; transform: translateY(14.42px) scaleY(0.39); animation-timing-function: steps(1, end); }
  66.8% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-arrow-down-1-0-fx-4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.2% { opacity: 1; transform: translateY(-3.94px) scaleY(0.52); }
  35.6% { opacity: 1; transform: translateY(-2px) scaleY(0.82); }
  38% { opacity: 1; transform: translateY(1.12px) scaleY(1); }
  40.4% { opacity: 1; transform: translateY(5px) scaleY(1); }
  42.8% { opacity: 1; transform: translateY(8.8px) scaleY(1); }
  45.2% { opacity: 1; transform: translateY(11.79px) scaleY(0.85); }
  47.6% { opacity: 1; transform: translateY(13.72px) scaleY(0.57); animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; animation-timing-function: steps(1, end); }
}
@keyframes la-arrow-down-1-0-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  21%, 25% { transform: translateY(-7.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33%, 42% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-arrow-down-1-0-shaft {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  21%, 25% { stroke-dasharray: 0.58 3; stroke-dashoffset: -0.47; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33%, 42% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-1-0 .la-arrow-down-1-0__head, .la-arrow-down-1-0 .la-arrow-down-1-0__shaft, .la-arrow-down-1-0 .la-arrow-down-1-0__top, .la-arrow-down-1-0 .la-arrow-down-1-0__bottom, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-1, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-2, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-3, .la-arrow-down-1-0 .la-arrow-down-1-0__fx-4 { animation: none !important; } }
`

export function ArrowDown10Icon({ size = 24, animate, className, ...props }: ArrowDown10IconProps) {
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
      className={`la-arrow-down-1-0${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-down-1-0__head" d="m3 16 4 4 4-4" />
      <path className="la-arrow-down-1-0__shaft" pathLength={1} d="M7 20V4" />
      <g className="la-arrow-down-1-0__top">
        <path d="M17 10V4h-2" />
        <path d="M15 10h4" />
      </g>
      <g className="la-arrow-down-1-0__bottom">
        <rect x="15" y="14" width="4" height="6" ry="2" />
      </g>
      {/* the rest of the drum: two more in order, then the pair again */}
      <path className="la-arrow-down-1-0__fx-1" d="M15 4h2v6M15 10h4" />
      <path className="la-arrow-down-1-0__fx-2" d="M17 4a2 2 0 0 1 2 2v2a2 2 0 0 1-4 0V6a2 2 0 0 1 2-2z" />
      <path className="la-arrow-down-1-0__fx-3" d="M15 4h4l-2.2 2.5a1.8 1.8 0 1 1-1.8 3" />
      <path className="la-arrow-down-1-0__fx-4" d="M15 5.6a2 1.7 0 0 1 4 0c0 1.7-4 2.4-4 4.4h4" />
    </svg>
  )
}

export default ArrowDown10Icon
