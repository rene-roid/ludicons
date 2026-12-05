import type { SVGProps } from 'react'

export interface BookmarkCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped down (shared by the bookmarks): the ribbon is drawn up into a short tab under its top edge, hangs a
// beat, then drops to its full length and snaps taut; the jolt swings its forked tail out once before it eases
// to rest. While it moves, the ribbon is drawn by __fx stand-ins (top, two sides that scaleY from y=5, the fork
// riding on their ends with the same keyframes), so the line weight never changes; the Lucide path is hidden
// meanwhile and handed back on the last frame.
// Saved: the check is wiped off as the ribbon is drawn up, and ticked again once it has dropped, with a pop.
const css = `
.la-bookmark-check__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-check__fx-sides { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark-check__fx-top, .la-bookmark-check__fx-sides, .la-bookmark-check__fx-fork { opacity: 0; }
.la-bookmark-check__tick { transform-box: fill-box; transform-origin: center; }
.la-bookmark-check:hover .la-bookmark-check__sway, .la-bookmark-check.la-on .la-bookmark-check__sway { animation: la-bookmark-check-sway 1.1s both; }
.la-bookmark-check:hover .la-bookmark-check__ribbon, .la-bookmark-check.la-on .la-bookmark-check__ribbon { animation: la-bookmark-check-hide 1.1s steps(1, end) both; }
.la-bookmark-check:hover .la-bookmark-check__fx-top, .la-bookmark-check.la-on .la-bookmark-check__fx-top { animation: la-bookmark-check-show 1.1s steps(1, end) both; }
.la-bookmark-check:hover .la-bookmark-check__fx-sides, .la-bookmark-check.la-on .la-bookmark-check__fx-sides { animation: la-bookmark-check-sides 1.1s both; }
.la-bookmark-check:hover .la-bookmark-check__fx-fork, .la-bookmark-check.la-on .la-bookmark-check__fx-fork { animation: la-bookmark-check-fork 1.1s both; }
.la-bookmark-check:hover .la-bookmark-check__check, .la-bookmark-check.la-on .la-bookmark-check__check { animation: la-bookmark-check-tick 1.1s both; }
.la-bookmark-check:hover .la-bookmark-check__tick, .la-bookmark-check.la-on .la-bookmark-check__tick { animation: la-bookmark-check-pop 1.1s both; }
@keyframes la-bookmark-check-hide {
  0% { opacity: 1; }
  0.5%, 99.5% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-bookmark-check-show {
  0% { opacity: 0; }
  0.5%, 99.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-bookmark-check-sides {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20% { transform: scaleY(0.42); opacity: 1; animation-timing-function: ease-in-out; }
  27.27% { transform: scaleY(0.4); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: scaleY(1.05); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.91%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-check-fork {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20% { transform: translateY(-8.7px); opacity: 1; animation-timing-function: ease-in-out; }
  27.27% { transform: translateY(-9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(0.75px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.91%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-check-sway {
  0%, 39.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.09% { transform: rotate(-4deg) skewX(9deg); animation-timing-function: ease-in-out; }
  61.82% { transform: rotate(2deg) skewX(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bookmark-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12%, 51% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  66%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bookmark-check-pop {
  0%, 65% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.3) rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-check .la-bookmark-check__sway, .la-bookmark-check .la-bookmark-check__ribbon, .la-bookmark-check .la-bookmark-check__fx-top, .la-bookmark-check .la-bookmark-check__fx-sides, .la-bookmark-check .la-bookmark-check__fx-fork, .la-bookmark-check .la-bookmark-check__check, .la-bookmark-check .la-bookmark-check__tick { animation: none !important; } }
`

export function BookmarkCheckIcon({ size = 24, animate, className, ...props }: BookmarkCheckIconProps) {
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
      className={`la-bookmark-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bookmark-check__sway">
        <path className="la-bookmark-check__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <g className="la-bookmark-check__stand">
          <path className="la-bookmark-check__fx-top" d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
          <path className="la-bookmark-check__fx-sides" d="M5 5v15M19 5v15" />
          <path className="la-bookmark-check__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <g className="la-bookmark-check__tick">
          <path className="la-bookmark-check__check" pathLength={1} d="m9 10 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default BookmarkCheckIcon
