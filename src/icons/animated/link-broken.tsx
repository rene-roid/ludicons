import type { SVGProps } from 'react'

export interface LinkBrokenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Broken: the two halves come together round a thick pin into one closed link, the link is pulled tight, and it snaps: the pin
// is gone, the halves fly apart and the crack flashes on all four sides (the closed link is shared by link-*).
const css = `
.la-link-broken .la-link-broken__fx-pin { opacity: 0; }
.la-link-broken .la-link-broken__fx-pin { transform-box: view-box; transform-origin: 12px 12px; }
.la-link-broken:hover .la-link-broken__near, .la-link-broken.la-on .la-link-broken__near { animation: la-link-broken-near 0.9s both; }
.la-link-broken:hover .la-link-broken__far, .la-link-broken.la-on .la-link-broken__far { animation: la-link-broken-far 0.9s both; }
.la-link-broken:hover .la-link-broken__tick-out, .la-link-broken.la-on .la-link-broken__tick-out { animation: la-link-broken-tick-out 0.9s both; }
.la-link-broken:hover .la-link-broken__tick-in, .la-link-broken.la-on .la-link-broken__tick-in { animation: la-link-broken-tick-in 0.9s both; }
.la-link-broken:hover .la-link-broken__fx-pin, .la-link-broken.la-on .la-link-broken__fx-pin { animation: la-link-broken-pin 0.9s both; }
@keyframes la-link-broken-near {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.889%, 47.778% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.889% { transform: translate(1.7px, -1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.556%, 100% { transform: none; }
}
@keyframes la-link-broken-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.889%, 47.778% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: translate(1.5px, -1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.889% { transform: translate(-1.7px, 1.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.556%, 100% { transform: none; }
}
@keyframes la-link-broken-tick-out {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: ease-in; }
  12.222% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.9; stroke-width: 2; animation-timing-function: steps(1, end); }
  12.333% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.8; stroke-width: 2; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.8; stroke-width: 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.889% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.333%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-link-broken-tick-in {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: ease-in; }
  12.222% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; stroke-width: 2; animation-timing-function: steps(1, end); }
  12.333% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.8; stroke-width: 2; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.8; stroke-width: 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.889% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.333%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-link-broken-pin {
  0% { opacity: 0; stroke-width: 4.4; transform: none; animation-timing-function: steps(1, end); }
  27.778% { opacity: 1; stroke-width: 4.4; transform: none; animation-timing-function: linear; }
  47.778% { opacity: 1; stroke-width: 4.4; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; stroke-width: 2.2; transform: scale(1.3); animation-timing-function: steps(1, end); }
  60.111%, 100% { opacity: 0; stroke-width: 2.2; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-link-broken .la-link-broken__near, .la-link-broken .la-link-broken__far, .la-link-broken .la-link-broken__tick-out, .la-link-broken .la-link-broken__tick-in, .la-link-broken .la-link-broken__fx-pin { animation: none !important; } }
`

export function LinkBrokenIcon({ size = 24, animate, className, ...props }: LinkBrokenIconProps) {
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
      className={`la-link-broken${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-link-broken__near" d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
      <path className="la-link-broken__far" d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
      <path className="la-link-broken__fx-pin" d="M9.9 14.1l4.2-4.2" />
      <path className="la-link-broken__tick-out" pathLength={1} d="M17 20v2" />
      <path className="la-link-broken__tick-in" pathLength={1} d="M2 7h2" />
      <path className="la-link-broken__tick-out" pathLength={1} d="M20 17h2" />
      <path className="la-link-broken__tick-in" pathLength={1} d="M7 2v2" />
    </svg>
  )
}

export default LinkBrokenIcon
