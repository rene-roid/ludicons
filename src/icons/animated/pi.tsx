import { type SVGProps, useId } from 'react'

export interface PiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Three point one four: pi pulls its legs up into its roof, and the number rolls down out of it digit by digit, 3,
// then .1, then 4; it is rolled up again and the legs drop back.
const css = `
.la-pi .la-pi__fx-number { opacity: 0; }
.la-pi:hover .la-pi__roof, .la-pi.la-on .la-pi__roof { animation: la-pi-roof 1.25s both; }
.la-pi:hover .la-pi__left, .la-pi.la-on .la-pi__left { animation: la-pi-left 1.25s both; }
.la-pi:hover .la-pi__right, .la-pi.la-on .la-pi__right { animation: la-pi-right 1.25s both; }
.la-pi:hover .la-pi__fx-number, .la-pi.la-on .la-pi__fx-number { animation: la-pi-num 1.25s steps(1, end) both; }
.la-pi:hover .la-pi__d1, .la-pi.la-on .la-pi__d1 { animation: la-pi-d1 1.25s both; }
.la-pi:hover .la-pi__d2, .la-pi.la-on .la-pi__d2 { animation: la-pi-d2 1.25s both; }
.la-pi:hover .la-pi__d3, .la-pi.la-on .la-pi__d3 { animation: la-pi-d3 1.25s both; }
@keyframes la-pi-roof {
  0% { transform: none; }
  4.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: translate(0px, -2px); }
  76.8% { transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { transform: none; }
  100% { transform: none; }
}
@keyframes la-pi-left {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  12.88% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  77.52% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
  77.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pi-right {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  12.88% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  77.52% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
  77.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pi-num {
  0% { opacity: 0; }
  12% { opacity: 1; }
  80% { opacity: 0; }
}
@keyframes la-pi-d1 {
  0% { transform: translate(0px, -17px); }
  13.6% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  25.6% { transform: none; }
  66.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  75.2% { transform: translate(0px, -17px); }
  99.68% { transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-pi-d2 {
  0% { transform: translate(0px, -17px); }
  23.2% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  35.2% { transform: none; }
  68.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  77.6% { transform: translate(0px, -17px); }
  99.68% { transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-pi-d3 {
  0% { transform: translate(0px, -17px); }
  32.8% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  44.8% { transform: none; }
  71.2% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  80% { transform: translate(0px, -17px); }
  99.68% { transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pi .la-pi__roof, .la-pi .la-pi__left, .la-pi .la-pi__right, .la-pi .la-pi__fx-number, .la-pi .la-pi__d1, .la-pi .la-pi__d2, .la-pi .la-pi__d3 { animation: none !important; } }
`

export function PiIcon({ size = 24, animate, className, ...props }: PiIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-pi-under-${uid}`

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
      className={`la-pi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the number shows only below the roof it rolls out of */}
        <clipPath id={underId}>
          <path d="M6.500 5H24v19H0V7.200h6.500z" />
        </clipPath>
      </defs>
      <g className="la-pi__roof">
        <line className="la-pi__left" pathLength={1} x1="9" x2="9" y1="4" y2="20" />
        <path d="M4 7c0-1.7 1.3-3 3-3h13" />
        <path className="la-pi__right" pathLength={1} d="M18 20c-1.7 0-3-1.3-3-3V4" />
      </g>
      <g className="la-pi__fx-number" clipPath={`url(#${underId})`}>
        <g className="la-pi__d1">
          <path className="la-pi__fx-number-1" d="M2.2 9.5h4.6l-2.6 3.9c1.7 0 2.9 1.2 2.9 2.9 0 1.8-1.3 3.2-3.1 3.2-1 0-1.7-.3-2.2-1" />
        </g>
        <g className="la-pi__d2">
          <path className="la-pi__fx-number-2" d="M9.7 19.5h.01M11.5 10.9l1.9-1.4v10" />
        </g>
        <g className="la-pi__d3">
          <path className="la-pi__fx-number-3" d="M20.3 19.5v-10l-3.9 7H22" />
        </g>
      </g>
    </svg>
  )
}

export default PiIcon
