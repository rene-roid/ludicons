import type { SVGProps } from 'react'

export interface BananaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Peeled open: the peel zips up over the fruit until the banana is closed, then it is torn from the tip down: the split runs
// down the fruit while a strip folds out on each side and grows longer, until both hang where Lucide drew them.
// While it plays, the peel line is replaced by two __fx strips that start at the split (14 15); together they are
// exactly the original path.
const css = `
.la-banana .la-banana__fx-left, .la-banana .la-banana__fx-right { transform-box: view-box; transform-origin: 14px 15px; opacity: 0; }
.la-banana:hover .la-banana__peel, .la-banana.la-on .la-banana__peel { animation: la-banana-hide 1.3s both; }
.la-banana:hover .la-banana__split, .la-banana.la-on .la-banana__split { animation: la-banana-split 1.3s both; }
.la-banana:hover .la-banana__fx-left, .la-banana.la-on .la-banana__fx-left { animation: la-banana-left 1.3s both; }
.la-banana:hover .la-banana__fx-right, .la-banana.la-on .la-banana__fx-right { animation: la-banana-right 1.3s both; }
@keyframes la-banana-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1%, 97% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-banana-split {
  0%, 1% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  14% { transform: translate(1px, -5px); animation-timing-function: cubic-bezier(.2, .4, .5, 1); }
  26%, 38% { transform: translate(-.6px, -13px); animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  60% { transform: translate(1px, -5.5px); animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-banana-left {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  26% { opacity: 1; transform: rotate(12deg); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  27%, 37% { opacity: 0; transform: rotate(12deg); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: rotate(12deg); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  96%, 97% { opacity: 1; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-banana-right {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  26% { opacity: 1; transform: rotate(-28deg); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  27%, 37% { opacity: 0; transform: rotate(-28deg); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: rotate(-28deg); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  96%, 97% { opacity: 1; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-banana .la-banana__peel, .la-banana .la-banana__split, .la-banana .la-banana__fx-left, .la-banana .la-banana__fx-right { animation: none !important; } }
`

export function BananaIcon({ size = 24, animate, className, ...props }: BananaIconProps) {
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
      className={`la-banana${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-banana__peel" d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" />
      <path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11" />
      <g className="la-banana__split">
        <path className="la-banana__fx-left" pathLength={1} d="M14 15c-2-4-6.5-4-10-2" />
        <path className="la-banana__fx-right" pathLength={1} d="M14 15a5.5 5.5 0 0 1 8 5" />
      </g>
    </svg>
  )
}

export default BananaIcon
