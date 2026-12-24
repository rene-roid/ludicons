import { type SVGProps } from 'react'

export interface LinkBrokenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Broken: the two halves meet and make one closed link, it is pulled, and it gives way: the halves part and the crack
// shows on all four sides again.
const css = `
.la-link-broken:hover .la-link-broken__near, .la-link-broken.la-on .la-link-broken__near { animation: la-link-broken-near 0.94s both; }
.la-link-broken:hover .la-link-broken__far, .la-link-broken.la-on .la-link-broken__far { animation: la-link-broken-far 0.94s both; }
.la-link-broken:hover .la-link-broken__tick-out, .la-link-broken.la-on .la-link-broken__tick-out { animation: la-link-broken-tick-out 0.94s both; }
.la-link-broken:hover .la-link-broken__tick-in, .la-link-broken.la-on .la-link-broken__tick-in { animation: la-link-broken-tick-in 0.94s both; }
@keyframes la-link-broken-near {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.79%, 46.81% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.09% { transform: translate(1.2px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { transform: none; }
}
@keyframes la-link-broken-far {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.79%, 46.81% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.09% { transform: translate(-1.2px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.74%, 100% { transform: none; }
}
@keyframes la-link-broken-tick-out {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  15% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  53.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.34%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-link-broken-tick-in {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  15% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  53.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.34%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-broken .la-link-broken__near, .la-link-broken .la-link-broken__far, .la-link-broken .la-link-broken__tick-out, .la-link-broken .la-link-broken__tick-in { animation: none !important; } }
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
      <path className="la-link-broken__tick-out" pathLength={1} d="M17 20v2" />
      <path className="la-link-broken__tick-in" pathLength={1} d="M2 7h2" />
      <path className="la-link-broken__tick-out" pathLength={1} d="M20 17h2" />
      <path className="la-link-broken__tick-in" pathLength={1} d="M7 2v2" />
    </svg>
  )
}

export default LinkBrokenIcon
