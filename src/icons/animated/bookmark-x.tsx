import type { SVGProps } from 'react'

export interface BookmarkXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dropped down (shared by the bookmarks): the ribbon is drawn up into a short tab under its top edge, hangs a
// beat, then drops to its full length and snaps taut; the jolt swings its forked tail out once before it eases
// to rest. While it moves, the ribbon is drawn by __fx stand-ins (top, two sides that scaleY from y=5, the fork
// riding on their ends with the same keyframes), so the line weight never changes; the Lucide path is hidden
// meanwhile and handed back on the last frame.
// Unsaved: the X is wiped off as the ribbon is drawn up; once it has dropped it is crossed out again, one hard
// slash and then the other.
const css = `
.la-bookmark-x__sway { transform-box: view-box; transform-origin: 12px 3px; }
.la-bookmark-x__fx-sides { transform-box: view-box; transform-origin: 12px 5px; }
.la-bookmark-x__fx-top, .la-bookmark-x__fx-sides, .la-bookmark-x__fx-fork { opacity: 0; }
.la-bookmark-x:hover .la-bookmark-x__sway, .la-bookmark-x.la-on .la-bookmark-x__sway { animation: la-bookmark-x-sway 1.1s both; }
.la-bookmark-x:hover .la-bookmark-x__ribbon, .la-bookmark-x.la-on .la-bookmark-x__ribbon { animation: la-bookmark-x-hide 1.1s steps(1, end) both; }
.la-bookmark-x:hover .la-bookmark-x__fx-top, .la-bookmark-x.la-on .la-bookmark-x__fx-top { animation: la-bookmark-x-show 1.1s steps(1, end) both; }
.la-bookmark-x:hover .la-bookmark-x__fx-sides, .la-bookmark-x.la-on .la-bookmark-x__fx-sides { animation: la-bookmark-x-sides 1.1s both; }
.la-bookmark-x:hover .la-bookmark-x__fx-fork, .la-bookmark-x.la-on .la-bookmark-x__fx-fork { animation: la-bookmark-x-fork 1.1s both; }
.la-bookmark-x:hover .la-bookmark-x__x1, .la-bookmark-x.la-on .la-bookmark-x__x1 { animation: la-bookmark-x-x1 1.1s both; }
.la-bookmark-x:hover .la-bookmark-x__x2, .la-bookmark-x.la-on .la-bookmark-x__x2 { animation: la-bookmark-x-x2 1.1s both; }
@keyframes la-bookmark-x-hide {
  0% { opacity: 1; }
  0.5%, 99.5% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-bookmark-x-show {
  0% { opacity: 0; }
  0.5%, 99.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-bookmark-x-sides {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20% { transform: scaleY(0.42); opacity: 1; animation-timing-function: ease-in-out; }
  27.27% { transform: scaleY(0.4); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: scaleY(1.05); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.91%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-x-fork {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20% { transform: translateY(-8.7px); opacity: 1; animation-timing-function: ease-in-out; }
  27.27% { transform: translateY(-9px); opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(0.75px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.91%, 99.5% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@keyframes la-bookmark-x-sway {
  0%, 39.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.09% { transform: rotate(-4deg) skewX(9deg); animation-timing-function: ease-in-out; }
  61.82% { transform: rotate(2deg) skewX(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-bookmark-x-x1 {
  0%, 3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  9%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  56%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bookmark-x-x2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  7%, 62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bookmark-x .la-bookmark-x__sway, .la-bookmark-x .la-bookmark-x__ribbon, .la-bookmark-x .la-bookmark-x__fx-top, .la-bookmark-x .la-bookmark-x__fx-sides, .la-bookmark-x .la-bookmark-x__fx-fork, .la-bookmark-x .la-bookmark-x__x1, .la-bookmark-x .la-bookmark-x__x2 { animation: none !important; } }
`

export function BookmarkXIcon({ size = 24, animate, className, ...props }: BookmarkXIconProps) {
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
      className={`la-bookmark-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bookmark-x__sway">
        <path className="la-bookmark-x__ribbon" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
        <g className="la-bookmark-x__stand">
          <path className="la-bookmark-x__fx-top" d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
          <path className="la-bookmark-x__fx-sides" d="M5 5v15M19 5v15" />
          <path className="la-bookmark-x__fx-fork" d="M19 20a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20" />
        </g>
        <path className="la-bookmark-x__x1" pathLength={1} d="m9.5 7.5 5 5" />
        <path className="la-bookmark-x__x2" pathLength={1} d="m14.5 7.5-5 5" />
      </g>
    </svg>
  )
}

export default BookmarkXIcon
