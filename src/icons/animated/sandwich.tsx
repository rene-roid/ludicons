import type { SVGProps } from 'react'

export interface SandwichIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Making the sandwich: the top slice is lifted off, a wavy lettuce leaf is laid on from one side and a thick slice of ham
// from the other, and the top is pressed back down so the whole thing gives under the hand.
const css = `
.la-sandwich { overflow: visible; }
.la-sandwich .la-sandwich__fx-lettuce, .la-sandwich .la-sandwich__fx-ham, .la-sandwich .la-sandwich__fx-edge { opacity: 0; }
.la-sandwich:hover .la-sandwich__all, .la-sandwich.la-on .la-sandwich__all { animation: la-sandwich-all 1.2s both; }
.la-sandwich:hover .la-sandwich__top, .la-sandwich.la-on .la-sandwich__top { animation: la-sandwich-top 1.2s both; }
.la-sandwich:hover .la-sandwich__bottom, .la-sandwich.la-on .la-sandwich__bottom { animation: la-sandwich-bottom 1.2s both; }
.la-sandwich:hover .la-sandwich__fx-edge, .la-sandwich.la-on .la-sandwich__fx-edge { animation: la-sandwich-fx-edge 1.2s both; }
.la-sandwich:hover .la-sandwich__fx-lettuce, .la-sandwich.la-on .la-sandwich__fx-lettuce { animation: la-sandwich-fx-lettuce 1.2s both; }
.la-sandwich:hover .la-sandwich__fx-ham, .la-sandwich.la-on .la-sandwich__fx-ham { animation: la-sandwich-fx-ham 1.2s both; }
@keyframes la-sandwich-all {
  0% { transform: none; animation-timing-function: linear; }
  70% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { transform: translateY(1.6px); animation-timing-function: steps(1, end); }
  80% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-sandwich-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(-7px); animation-timing-function: steps(1, end); }
  60% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63% { transform: translateY(-7.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-sandwich-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateY(3px); animation-timing-function: steps(1, end); }
  62% { transform: translateY(3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-sandwich-fx-edge {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-sandwich-fx-lettuce {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  21% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: translateY(0px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  70.1% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-sandwich-fx-ham {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: translateY(3px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  70.1% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sandwich .la-sandwich__all, .la-sandwich .la-sandwich__top, .la-sandwich .la-sandwich__bottom, .la-sandwich .la-sandwich__fx-edge, .la-sandwich .la-sandwich__fx-lettuce, .la-sandwich .la-sandwich__fx-ham { animation: none !important; } }
`

export function SandwichIcon({ size = 24, animate, className, ...props }: SandwichIconProps) {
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
      className={`la-sandwich${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sandwich__all">
        <g className="la-sandwich__bottom">
          <path d="M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" />
          <path d="M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" />
          <path d="m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" />
          <path className="la-sandwich__fx-edge" d="M3 15h18" />
        </g>
        <path className="la-sandwich__fx-lettuce" pathLength={1} d="M2.5 14.6q1.58-1.9 3.17 0t3.17 0 3.17 0 3.17 0 3.17 0 3.15 0" />
        <path className="la-sandwich__fx-ham" pathLength={1} strokeWidth={2.2} d="M4 10.8h16" />
        <g className="la-sandwich__top">
          <path d="m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" />
          <rect width="20" height="4" x="2" y="11" rx="1" />
        </g>
      </g>
    </svg>
  )
}

export default SandwichIcon
