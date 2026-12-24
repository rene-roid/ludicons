import type { SVGProps } from 'react'

export interface SquareDashedTopSolidIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snake: the solid line sets off from the top and runs round the box, swallowing every dash it meets and growing on each, until it
// has gone all the way round and catches its own tail: the box is whole. Then its tail runs on round after it, letting the dashes
// back out behind it, until it lies along the top again.
// The snake is a dash on a stand-in outline; the dashes under the top edge are stand-ins too and match those of the other sides.
const css = `
.la-square-dashed-top-solid .la-square-dashed-top-solid__fx-snake { opacity: 0; }
.la-square-dashed-top-solid .la-square-dashed-top-solid__fx-under { opacity: 0; }
.la-square-dashed-top-solid:hover .la-square-dashed-top-solid__top, .la-square-dashed-top-solid.la-on .la-square-dashed-top-solid__top { animation: la-square-dashed-top-solid-hide 1.15s both; }
.la-square-dashed-top-solid:hover .la-square-dashed-top-solid__fx-under, .la-square-dashed-top-solid.la-on .la-square-dashed-top-solid__fx-under { animation: la-square-dashed-top-solid-show 1.15s both; }
.la-square-dashed-top-solid:hover .la-square-dashed-top-solid__fx-snake, .la-square-dashed-top-solid.la-on .la-square-dashed-top-solid__fx-snake { animation: la-square-dashed-top-solid-show 1.15s both, la-square-dashed-top-solid-run 1.15s both; }
@keyframes la-square-dashed-top-solid-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-square-dashed-top-solid-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-top-solid-run {
  0%, 2% { stroke-dasharray: 20.283 48.283; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  50%, 58% { stroke-dasharray: 68.566 0; stroke-dashoffset: -20.283; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  95%, 100% { stroke-dasharray: 20.283 48.283; stroke-dashoffset: -68.566; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-top-solid .la-square-dashed-top-solid__top, .la-square-dashed-top-solid .la-square-dashed-top-solid__fx-under, .la-square-dashed-top-solid .la-square-dashed-top-solid__fx-snake { animation: none !important; } }
`

export function SquareDashedTopSolidIcon({ size = 24, animate, className, ...props }: SquareDashedTopSolidIconProps) {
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
      className={`la-square-dashed-top-solid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 21h1" />
      <path d="M21 14v1" />
      <path d="M21 19a2 2 0 0 1-2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path className="la-square-dashed-top-solid__top" d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M9 21h1" />
      <path className="la-square-dashed-top-solid__fx-under" d="M3 5a2 2 0 0 1 2-2M9 3h1M14 3h1M19 3a2 2 0 0 1 2 2" />
      <path className="la-square-dashed-top-solid__fx-snake" d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

export default SquareDashedTopSolidIcon
