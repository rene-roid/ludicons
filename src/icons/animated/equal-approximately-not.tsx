import type { SVGProps } from 'react'

export interface EqualApproximatelyNotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not even roughly: the slash pulls back out of the way and ripples run along the wavy bars while the top one runs
// out long and the bottom one draws in short; the slash strikes through, stops the ripples dead and jolts the sign,
// and then the bars even out again (equal-not's story, with waves).
const css = `
.la-equal-approximately-not .la-equal-approximately-not__fx-wave-1 { opacity: 0; }
.la-equal-approximately-not .la-equal-approximately-not__fx-wave-2 { opacity: 0; }
.la-equal-approximately-not:hover .la-equal-approximately-not__still, .la-equal-approximately-not.la-on .la-equal-approximately-not__still { animation: la-equal-approximately-not-still 1.2s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__fx-wave-1, .la-equal-approximately-not.la-on .la-equal-approximately-not__fx-wave-1 { animation: la-equal-approximately-not-flow 1.2s both, la-equal-approximately-not-top 1.2s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__fx-wave-2, .la-equal-approximately-not.la-on .la-equal-approximately-not__fx-wave-2 { animation: la-equal-approximately-not-flow 1.2s both, la-equal-approximately-not-bottom 1.2s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__slash, .la-equal-approximately-not.la-on .la-equal-approximately-not__slash { animation: la-equal-approximately-not-slash 1.2s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__all, .la-equal-approximately-not.la-on .la-equal-approximately-not__all { animation: la-equal-approximately-not-jolt 1.2s both; }
@keyframes la-equal-approximately-not-still {
  0%, 10% { opacity: 1; animation-timing-function: steps(1, end); }
  10.1% { opacity: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 1; }
}
@keyframes la-equal-approximately-not-flow {
  0%, 10% { opacity: 0; transform: translateX(-14px); stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  10.1% { opacity: 1; transform: translateX(-14px); stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, .1, .8, .9); }
  53%, 92% { opacity: 1; transform: translateX(14px); stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translateX(14px); stroke-dashoffset: 0; }
}
@keyframes la-equal-approximately-not-top {
  0%, 12% { stroke-dasharray: 1.0001 9; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 68% { stroke-dasharray: 1.2287 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91%, 100% { stroke-dasharray: 1.0001 9; }
}
@keyframes la-equal-approximately-not-bottom {
  0%, 12% { stroke-dasharray: 1.0001 9; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 68% { stroke-dasharray: 0.4572 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91%, 100% { stroke-dasharray: 1.0001 9; }
}
@keyframes la-equal-approximately-not-slash {
  0% { opacity: 1; stroke-dasharray: 19.9 60; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  17% { opacity: 1; stroke-dasharray: 1 60; animation-timing-function: steps(1, end); }
  17.1%, 44% { opacity: 0; stroke-dasharray: 2 60; animation-timing-function: steps(1, end); }
  44.1% { opacity: 1; stroke-dasharray: 2 60; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 100% { opacity: 1; stroke-dasharray: 19.9 60; }
}
@keyframes la-equal-approximately-not-jolt {
  0%, 52% { transform: none; animation-timing-function: ease-out; }
  56%, 60% { transform: translate(-1.4px, 1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-equal-approximately-not .la-equal-approximately-not__still, .la-equal-approximately-not .la-equal-approximately-not__fx-wave-1, .la-equal-approximately-not .la-equal-approximately-not__fx-wave-2, .la-equal-approximately-not .la-equal-approximately-not__slash, .la-equal-approximately-not .la-equal-approximately-not__all { animation: none !important; } }
`

export function EqualApproximatelyNotIcon({ size = 24, animate, className, ...props }: EqualApproximatelyNotIconProps) {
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
      className={`la-equal-approximately-not${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-equal-approximately-not__all">
        <path className="la-equal-approximately-not__still" d="M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        <path className="la-equal-approximately-not__still" d="M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        <path className="la-equal-approximately-not__fx-wave-1" pathLength={4} d="M-9 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        <path className="la-equal-approximately-not__fx-wave-2" pathLength={4} d="M-9 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        <line className="la-equal-approximately-not__slash" x1="19" x2="5" y1="5" y2="19" />
      </g>
    </svg>
  )
}

export default EqualApproximatelyNotIcon
