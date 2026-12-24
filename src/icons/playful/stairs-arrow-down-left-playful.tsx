import { type SVGProps } from 'react'

export interface StairsArrowDownLeftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Down you go: the arrow shoots off, and a little figure turns up on the top step and leaps down the stairs, one,
// two, three, throws up its arms at the bottom and is gone as the arrow comes back.
const css = `
.la-stairs-arrow-down-left-playful { overflow: visible; }
.la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-man, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-stand, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-leap, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-cheer { opacity: 0; }
.la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-man { transform-box: view-box; transform-origin: 0 0; }
.la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__head { transform-box: view-box; transform-origin: 3px 9px; }
.la-stairs-arrow-down-left-playful:hover .la-stairs-arrow-down-left-playful__fx-man, .la-stairs-arrow-down-left-playful.la-on .la-stairs-arrow-down-left-playful__fx-man { animation: la-stairs-arrow-down-left-playful-prop-man 1.2s both; }
.la-stairs-arrow-down-left-playful:hover .la-stairs-arrow-down-left-playful__fx-stand, .la-stairs-arrow-down-left-playful.la-on .la-stairs-arrow-down-left-playful__fx-stand { animation: la-stairs-arrow-down-left-playful-prop-stand 1.2s both; }
.la-stairs-arrow-down-left-playful:hover .la-stairs-arrow-down-left-playful__fx-leap, .la-stairs-arrow-down-left-playful.la-on .la-stairs-arrow-down-left-playful__fx-leap { animation: la-stairs-arrow-down-left-playful-prop-leap 1.2s both; }
.la-stairs-arrow-down-left-playful:hover .la-stairs-arrow-down-left-playful__fx-cheer, .la-stairs-arrow-down-left-playful.la-on .la-stairs-arrow-down-left-playful__fx-cheer { animation: la-stairs-arrow-down-left-playful-prop-cheer 1.2s both; }
.la-stairs-arrow-down-left-playful:hover .la-stairs-arrow-down-left-playful__shaft, .la-stairs-arrow-down-left-playful.la-on .la-stairs-arrow-down-left-playful__shaft { animation: la-stairs-arrow-down-left-playful-shaft 1.2s both; }
.la-stairs-arrow-down-left-playful:hover .la-stairs-arrow-down-left-playful__head, .la-stairs-arrow-down-left-playful.la-on .la-stairs-arrow-down-left-playful__head { animation: la-stairs-arrow-down-left-playful-head 1.2s both; }
@keyframes la-stairs-arrow-down-left-playful-prop-man {
  0% { opacity: 0; transform: translate(20px, 5px) scale(0.3); animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: translate(20px, 5px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67%, 20.83% { opacity: 1; transform: translate(20px, 5px); animation-timing-function: linear; }
  22.92% { opacity: 1; transform: translate(18.68px, 4.61px); animation-timing-function: linear; }
  25% { opacity: 1; transform: translate(17.49px, 4.7px); animation-timing-function: linear; }
  27.08% { opacity: 1; transform: translate(16.44px, 5.29px); animation-timing-function: linear; }
  29.17% { opacity: 1; transform: translate(15.56px, 6.37px); animation-timing-function: linear; }
  31.25% { opacity: 1; transform: translate(14.87px, 7.94px); animation-timing-function: linear; }
  33.33%, 36.67% { opacity: 1; transform: translate(14.5px, 10px); animation-timing-function: linear; }
  38.75% { opacity: 1; transform: translate(13.3px, 9.61px); animation-timing-function: linear; }
  40.83% { opacity: 1; transform: translate(12.22px, 9.7px); animation-timing-function: linear; }
  42.92% { opacity: 1; transform: translate(11.27px, 10.29px); animation-timing-function: linear; }
  45% { opacity: 1; transform: translate(10.46px, 11.37px); animation-timing-function: linear; }
  47.08% { opacity: 1; transform: translate(9.84px, 12.94px); animation-timing-function: linear; }
  49.17%, 52.5% { opacity: 1; transform: translate(9.5px, 15px); animation-timing-function: linear; }
  54.58% { opacity: 1; transform: translate(8.18px, 14.61px); animation-timing-function: linear; }
  56.67% { opacity: 1; transform: translate(6.99px, 14.7px); animation-timing-function: linear; }
  58.75% { opacity: 1; transform: translate(5.94px, 15.29px); animation-timing-function: linear; }
  60.83% { opacity: 1; transform: translate(5.06px, 16.37px); animation-timing-function: linear; }
  62.92% { opacity: 1; transform: translate(4.37px, 17.94px); animation-timing-function: linear; }
  65% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: linear; }
  69.17% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { opacity: 1; transform: translate(4px, 18.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.83% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: linear; }
  86.67% { opacity: 1; transform: translate(4px, 20px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.33% { opacity: 1; transform: translate(4px, 20px) scale(0.3); animation-timing-function: steps(1, end); }
  93.42%, 100% { opacity: 0; transform: translate(4px, 20px) scale(0.3); }
}
@keyframes la-stairs-arrow-down-left-playful-prop-stand {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.83% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  36.67% { opacity: 0; animation-timing-function: steps(1, end); }
  49.17% { opacity: 1; animation-timing-function: steps(1, end); }
  52.5% { opacity: 0; animation-timing-function: steps(1, end); }
  65% { opacity: 1; animation-timing-function: steps(1, end); }
  69.17% { opacity: 0; animation-timing-function: steps(1, end); }
  84.17% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-stairs-arrow-down-left-playful-prop-leap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.83% { opacity: 1; animation-timing-function: steps(1, end); }
  33.33% { opacity: 0; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; animation-timing-function: steps(1, end); }
  49.17% { opacity: 0; animation-timing-function: steps(1, end); }
  52.5% { opacity: 1; animation-timing-function: steps(1, end); }
  65% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stairs-arrow-down-left-playful-prop-cheer {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; animation-timing-function: steps(1, end); }
  84.17% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stairs-arrow-down-left-playful-shaft {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  10.08% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  78.33% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.67%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-stairs-arrow-down-left-playful-head {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  5.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.17% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  14.25% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  83.33% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-man, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-stand, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-leap, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__fx-cheer, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__shaft, .la-stairs-arrow-down-left-playful .la-stairs-arrow-down-left-playful__head { animation: none !important; } }
`

export function StairsArrowDownLeftPlayfulIcon({ size = 24, animate, className, ...props }: StairsArrowDownLeftPlayfulIconProps) {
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
      className={`la-stairs-arrow-down-left-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 21h4a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1V7a1 1 0 0 1 1-1h4" />
      <path className="la-stairs-arrow-down-left-playful__head" d="M7 9H3V5" />
      <path className="la-stairs-arrow-down-left-playful__shaft" pathLength={1} d="m3 9 6-6" />
      <g className="la-stairs-arrow-down-left-playful__fx-man">
        <path className="la-stairs-arrow-down-left-playful__fx-man-face" fill="currentColor" stroke="none" d="M-1.6-6.7a1.6 1.6 0 0 1 3.2 0 1.6 1.6 0 0 1-3.2 0z" />
        <path className="la-stairs-arrow-down-left-playful__fx-stand" strokeWidth={1.6} d="M0-4.4V-2.6L-.9-.8M0-2.6.9-.8" />
        <path className="la-stairs-arrow-down-left-playful__fx-leap" strokeWidth={1.5} d="M0-4.4v1.6L2.2-1M0-2.8-1.9-2.6V-.9M2.1-3.3 0-4.3-2.2-4.9" />
        <path className="la-stairs-arrow-down-left-playful__fx-cheer" strokeWidth={1.5} d="M0-4.2v1.4L-1.3-.8M0-2.8 1.3-.8" />
      </g>
    </svg>
  )
}

export default StairsArrowDownLeftPlayfulIcon
