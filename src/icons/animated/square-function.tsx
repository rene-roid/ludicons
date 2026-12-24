import { type SVGProps, useId } from 'react'

export interface SquareFunctionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// f of x: the crossbar is drawn into the f, the f is pulled out wide into the graph of a function, and a ball, the x, runs all the
// way up the curve; at the top it is gone, and the graph closes up into the letter again.
// The curve is a stand-in with the letter's own bends; the ball's path is sampled from it, and the curve is cut clear around the ball.
const css = `
.la-square-function .la-square-function__fx-graph { opacity: 0; }
.la-square-function .la-square-function__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 6.9px 16.8px; }
.la-square-function:hover .la-square-function__bar, .la-square-function.la-on .la-square-function__bar { animation: la-square-function-bar 1.25s both; }
.la-square-function:hover .la-square-function__letter, .la-square-function.la-on .la-square-function__letter { animation: la-square-function-letter 1.25s both; }
.la-square-function:hover .la-square-function__fx-graph, .la-square-function.la-on .la-square-function__fx-graph { animation: la-square-function-graph 1.25s both; }
.la-square-function:hover .la-square-function__fx-ball, .la-square-function.la-on .la-square-function__fx-ball { animation: la-square-function-ball 1.25s both; }
@keyframes la-square-function-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.8% { opacity: 1; stroke-dasharray: .1 2.1; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  8.88% { opacity: 0; stroke-dasharray: .1 2.1; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  85.6% { opacity: 1; stroke-dasharray: .1 2.1; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.6%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-function-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.8% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-square-function-graph {
  0% { opacity: 0; d: path('M9 17C11 17 11.8 16 11.8 14.2L11.8 10C11.8 8 12.8 6.7 15 7'); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; d: path('M9 17C11 17 11.8 16 11.8 14.2L11.8 10C11.8 8 12.8 6.7 15 7'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8%, 72% { opacity: 1; d: path('M6.9 16.8C9.8 16.8 10.8 15.2 11.5 13.2L12.5 10.8C13.2 8.8 14.2 7.2 17.1 7.2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88% { opacity: 1; d: path('M9 17C11 17 11.8 16 11.8 14.2L11.8 10C11.8 8 12.8 6.7 15 7'); animation-timing-function: steps(1, end); }
  88.08%, 100% { opacity: 0; d: path('M9 17C11 17 11.8 16 11.8 14.2L11.8 10C11.8 8 12.8 6.7 15 7'); }
}
@keyframes la-square-function-ball {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  16.8% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  26.4% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  29.52% { opacity: 1; transform: translate(0.3px, -0.01px); animation-timing-function: linear; }
  32.64% { opacity: 1; transform: translate(1.13px, -0.09px); animation-timing-function: linear; }
  35.84% { opacity: 1; transform: translate(2.32px, -0.49px); animation-timing-function: linear; }
  38.96% { opacity: 1; transform: translate(3.52px, -1.48px); animation-timing-function: linear; }
  42.08% { opacity: 1; transform: translate(4.39px, -3.04px); animation-timing-function: linear; }
  45.2% { opacity: 1; transform: translate(5.1px, -4.8px); animation-timing-function: linear; }
  48.32% { opacity: 1; transform: translate(5.81px, -6.56px); animation-timing-function: linear; }
  51.44% { opacity: 1; transform: translate(6.68px, -8.12px); animation-timing-function: linear; }
  54.56% { opacity: 1; transform: translate(7.88px, -9.11px); animation-timing-function: linear; }
  57.76% { opacity: 1; transform: translate(9.07px, -9.51px); animation-timing-function: linear; }
  60.88% { opacity: 1; transform: translate(9.9px, -9.59px); animation-timing-function: linear; }
  64%, 69.6% { opacity: 1; transform: translate(10.2px, -9.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: translate(10.2px, -9.6px) scale(.3); animation-timing-function: steps(1, end); }
  76.08%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-square-function .la-square-function__bar, .la-square-function .la-square-function__letter, .la-square-function .la-square-function__fx-graph, .la-square-function .la-square-function__fx-ball { animation: none !important; } }
`

export function SquareFunctionIcon({ size = 24, animate, className, ...props }: SquareFunctionIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-square-function-halo-${uid}`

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
      className={`la-square-function${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-square-function__fx-ball" cx="6.9" cy="16.8" r="3.2" fill="black" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <path className="la-square-function__letter" d="M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3" />
      <path className="la-square-function__bar" pathLength={1} d="M9 11.2h5.7" />
      <g mask={`url(#${haloId})`}>
        <path className="la-square-function__fx-graph" d="M9 17C11 17 11.8 16 11.8 14.2L11.8 10C11.8 8 12.8 6.7 15 7" />
      </g>
      <circle className="la-square-function__fx-ball" cx="6.9" cy="16.8" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SquareFunctionIcon
