import type { SVGProps } from 'react'

export interface EqualApproximatelyNotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weighed and found different: the slash pulls back up out of the way and the wavy bars tip over to the right like a balance with
// one heavy pan, waves running downhill; then the slash strikes through, stops the waves dead and knocks the bars level.
const css = `
.la-equal-approximately-not .la-equal-approximately-not__beam { transform-box: view-box; transform-origin: 12px 12px; }
.la-equal-approximately-not .la-equal-approximately-not__fx-wave { opacity: 0; }
.la-equal-approximately-not:hover .la-equal-approximately-not__beam, .la-equal-approximately-not.la-on .la-equal-approximately-not__beam { animation: la-equal-approximately-not-beam 1.1s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__still, .la-equal-approximately-not.la-on .la-equal-approximately-not__still { animation: la-equal-approximately-not-still 1.1s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__fx-wave, .la-equal-approximately-not.la-on .la-equal-approximately-not__fx-wave { animation: la-equal-approximately-not-wave 1.1s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__slash, .la-equal-approximately-not.la-on .la-equal-approximately-not__slash { animation: la-equal-approximately-not-slash 1.1s both; }
.la-equal-approximately-not:hover .la-equal-approximately-not__all, .la-equal-approximately-not.la-on .la-equal-approximately-not__all { animation: la-equal-approximately-not-all 1.1s both; }
@keyframes la-equal-approximately-not-beam {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 53% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  60%, 100% { transform: none; }
}
@keyframes la-equal-approximately-not-still {
  0%, 8% { opacity: 1; animation-timing-function: steps(1, start); }
  8.1%, 61% { opacity: 0; animation-timing-function: steps(1, start); }
  61.1%, 100% { opacity: 1; }
}
@keyframes la-equal-approximately-not-wave {
  0%, 8% { opacity: 0; transform: translateX(-14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: -2; animation-timing-function: steps(1, start); }
  8.1% { opacity: 1; transform: translateX(-14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  57% { opacity: 1; transform: translateX(14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: 0; animation-timing-function: steps(1, start); }
  61% { opacity: 1; transform: translateX(14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: 0; animation-timing-function: steps(1, start); }
  61.1%, 100% { opacity: 0; transform: translateX(14px); stroke-dasharray: 1.0001 9; stroke-dashoffset: 0; }
}
@keyframes la-equal-approximately-not-slash {
  0% { stroke-dasharray: 19.9 60; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  20% { stroke-dasharray: 1 60; opacity: 1; animation-timing-function: steps(1, start); }
  20.1%, 48% { stroke-dasharray: 2 60; opacity: 0; animation-timing-function: steps(1, start); }
  48.1% { stroke-dasharray: 2 60; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { stroke-dasharray: 19.9 60; opacity: 1; }
}
@keyframes la-equal-approximately-not-all {
  0%, 57% { transform: none; animation-timing-function: ease-out; }
  62%, 66% { transform: translate(-1.6px, 1.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-equal-approximately-not .la-equal-approximately-not__beam, .la-equal-approximately-not .la-equal-approximately-not__still, .la-equal-approximately-not .la-equal-approximately-not__fx-wave, .la-equal-approximately-not .la-equal-approximately-not__slash, .la-equal-approximately-not .la-equal-approximately-not__all { animation: none !important; } }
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
        <g className="la-equal-approximately-not__beam">
          <path className="la-equal-approximately-not__still" d="M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
          <path className="la-equal-approximately-not__still" d="M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
          <path className="la-equal-approximately-not__fx-wave" pathLength={4} d="M-9 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
          <path className="la-equal-approximately-not__fx-wave" pathLength={4} d="M-9 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" />
        </g>
        <line className="la-equal-approximately-not__slash" x1="19" x2="5" y1="5" y2="19" />
      </g>
    </svg>
  )
}

export default EqualApproximatelyNotIcon
