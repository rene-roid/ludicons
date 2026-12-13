import type { SVGProps } from 'react'

export interface CheckCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Delivered, then read: both ticks pull their long strokes back into their corners and press down together like check;
// the front tick is flicked out first (delivered), and right after it the second one (read), each kicking up a little
// with its flick and easing back. The second, short tick is pulled back only part way so it never shrinks to a dot.
// Both paths start at the long stroke's tip, so a negative dash offset pulls that stroke back into the corner.
const css = `
.la-check-check .la-check-check__tick-a { transform-box: view-box; transform-origin: 7px 17px; }
.la-check-check .la-check-check__tick-b { transform-box: view-box; transform-origin: 14.5px 17.5px; }
.la-check-check:hover .la-check-check__tick-a, .la-check-check.la-on .la-check-check__tick-a { animation: la-check-check-tick-a 1s both; }
.la-check-check:hover .la-check-check__mark-a, .la-check-check.la-on .la-check-check__mark-a { animation: la-check-check-flick-a 1s both; }
.la-check-check:hover .la-check-check__tick-b, .la-check-check.la-on .la-check-check__tick-b { animation: la-check-check-tick-b 1s both; }
.la-check-check:hover .la-check-check__mark-b, .la-check-check.la-on .la-check-check__mark-b { animation: la-check-check-flick-b 1s both; }
@keyframes la-check-check-tick-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 34% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(.5px, -1px) rotate(-4deg); animation-timing-function: ease-in-out; }
  82%, 100% { transform: none; }
}
@keyframes la-check-check-flick-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 34% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.6875; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-check-check-tick-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 42% { transform: translate(-.4px, 2px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateY(-1px) rotate(-4deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-check-check-flick-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30%, 42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-check-check .la-check-check__tick-a, .la-check-check .la-check-check__mark-a, .la-check-check .la-check-check__tick-b, .la-check-check .la-check-check__mark-b { animation: none !important; } }
`

export function CheckCheckIcon({ size = 24, animate, className, ...props }: CheckCheckIconProps) {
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
      className={`la-check-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-check-check__tick-a">
        <path className="la-check-check__mark-a" pathLength={1} d="M18 6 7 17l-5-5" />
      </g>
      <g className="la-check-check__tick-b">
        <path className="la-check-check__mark-b" pathLength={1} d="m22 10-7.5 7.5L13 16" />
      </g>
    </svg>
  )
}

export default CheckCheckIcon
